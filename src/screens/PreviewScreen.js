import React, { useEffect, useState } from 'react';
import {
  Text,
  StyleSheet,
  StatusBar, 
  View,
  Platform,
  ImageBackground
} from 'react-native';
import * as Updates from "expo-updates";
import axios from 'axios';
import {WebView} from 'react-native-webview';
import appsFlyer from "react-native-appsflyer";
// import {OneSignal} from "react-native-onesignal";
import * as ScreenOrientation from "expo-screen-orientation";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { PlayInstallReferrer } from 'react-native-play-install-referrer';

const PreviewScreen = ({ navigation }) => {

    const navigateToWelcome = () => {
      navigation.replace('Welcome');
    };

  const [urlStatus, setUrlStatus] = useState(false);
  const [urlString, setUrlString] = useState("");

  async function updatestart() {
    const res = await Updates.checkForUpdateAsync();
    if (res.isAvailable) {
      await Updates.fetchUpdateAsync();
      await Updates.reloadAsync();
    }
  }

  const getAppsUID = () => {
    return new Promise((resolve, reject) => {
        appsFlyer.getAppsFlyerUID((err, appsUID) => {
            if (err) {
                reject(err);
            } else {
                resolve(appsUID);
            }
        });
    });
  };

  const checkAsyncStorage = async () => {
    try {
        const checkAnswer = await AsyncStorage.getItem('answer');
        if (checkAnswer) {
            setUrlString(checkAnswer);
            setUrlStatus(true);
        } else {
          checkDeepLink();
        }
    } catch (error) {
        checkDeepLink();
    }
}

const checkStatus = async (param) => {
    try {
        const response = await axios.get(param);
        setUrlString(param);
        setUrlStatus(true);
        await AsyncStorage.setItem('answer', param);
    } catch (error) {
        await AsyncStorage.removeItem('answer');
        if (error.response) {
            console.log('URL status:', error.response.status);
        }
        navigateToWelcome();
        return;
    }
};

const withTimeout = (promise, timeout = 8000) => {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error('Timeout: Operation did not complete in time.'));
    }, timeout);

    promise
      .then((result) => {
        clearTimeout(timer);
        resolve(result);
      })
      .catch((err) => {
        clearTimeout(timer);
        reject(err);
      });
  });
};

const awaitConversionData = async () => {
  return withTimeout(
    new Promise((resolve, reject) => {
      appsFlyer.onInstallConversionData(
        (conversion_data) => {
          resolve(conversion_data?.data || {appsFlyerData: 'No data'});
        },
        (error) => {
          reject(error || new Error('AppsFlyer conversion data error.'));
        }
      );
    }),
    8000
  ).catch((err) => {
    console.warn("Conversion data failed:", err.message);
    return {appsFlyerData: 'No data'};
  });
};

const assetaceReferrer = () => {
  return withTimeout(
    new Promise((resolve, reject) => {
      PlayInstallReferrer.getInstallReferrerInfo((installReferrerInfo, error) => {
        if (!error && installReferrerInfo) {
          resolve(installReferrerInfo);
        } else {
          reject(new Error("Install referrer info error."));
        }
      });
    }),
    8000
  ).catch((err) => {
    console.warn("Referrer info failed:", err.message);
    return {installReferrerInfo: 'No data'};
  });
};

async function fetchData(data) {
  try {
    const appHead = {
      "Content-Type": "application/json",
      Accept: "application/json",
    };
    const techLink = "https://respfit.top/countincome-tech";
   
  const result = await axios.post(techLink, data, {
    headers: appHead,
  });
    return result.data.status;
  } catch (error) {
    console.log("Error during fetchData:", error);
  }
};

const checkDeepLink = async () => {
  const appuid = await getAppsUID();
  let storedExternalId = await AsyncStorage.getItem('external_id');
  let appsFlyerData = await awaitConversionData();
  let sourceData = {
    app_id: "com.count.iincome",
    appsflyer_id: `${appuid}`,
    package_id: "com.count.iincome",
    dev_key: "MbmeNitiiULyi9uSo9PynF",
    onesignal_app_id: "ef6cf7a5-0a38-4442-97a9-c165c055dce9",
    onesignal_external_id: `${storedExternalId}`,
    app_name: "Calculateincome"
  };

  const fullData = { ...sourceData, ...appsFlyerData };

  if (Platform.OS === 'ios') {
    fullData.platform = 'ios';
    fullData.app_id = "";
    fullData.package_id = "";
    fullData.dev_key = 'MbmeNitiiULyi9uSo9PynF';
    fullData.onesignal_app_id = "ef6cf7a5-0a38-4442-97a9-c165c055dce9";
    let deepLinkData = {};
    appsFlyer.onDeepLink((res) => {
      deepLinkData.deepLinkStatus = res.deepLinkStatus;
      deepLinkData.deepLinkStatusFull = res.status;
      deepLinkData = { ...deepLinkData, ...res.data };
    });
    const iosData = { ...fullData, ...deepLinkData };
    const result = await fetchData(iosData);
    checkStatus(result);
  } else if (Platform.OS === 'android') {
    fullData.platform = 'android';
    fullData.package_id = "com.count.iincome";
    fullData.dev_key = 'MbmeNitiiULyi9uSo9PynF';
    fullData.onesignal_app_id = "ef6cf7a5-0a38-4442-97a9-c165c055dce9";
    const assetaceIInfo = await assetaceReferrer();
    const androidData = { ...fullData, ...assetaceIInfo };
    const result = await fetchData(androidData);
    checkStatus(result);
  } else {
    console.log('Platform not recognized');
    return;
  }
}

const initializeExternalId = async () => {
  try {
  let storedExternalId = await AsyncStorage.getItem('external_id');
  if (!storedExternalId) {
      storedExternalId = Date.now().toString();
      // OneSignal.login(storedExternalId);
      await AsyncStorage.setItem('external_id', storedExternalId);
  } 
  } catch (error) {
    console.error('Error generating or retrieving external_id:', error);
  }
};

const initParams = () => {
  const options = {
    isDebug: false,
    devKey: "MbmeNitiiULyi9uSo9PynF",
    onInstallConversionDataListener: true,
    onDeepLinkListener: true,
    timeToWaitForATTUserAuthorization: 10,
    appId: "",
  };
  if (Platform.OS === 'ios') {
    options.devKey = 'MbmeNitiiULyi9uSo9PynF';
    options.appId = '';
  } else if (Platform.OS === 'android') {
    options.devKey = 'MbmeNitiiULyi9uSo9PynF';
  } 
  return options
}

    useEffect(() => {
      const updateOptions = initParams();
      updatestart();
      ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.DEFAULT);
      // OneSignal.initialize("ef6cf7a5-0a38-4442-97a9-c165c055dce9");
      // OneSignal.Notifications.requestPermission(true);
      initializeExternalId();
      checkAsyncStorage();
      appsFlyer.initSdk(updateOptions);
    }, [])

  return (
    
    <View style={{ flex: 1}}>
      <StatusBar hidden={true} />
      {urlStatus ? (
        <WebView
          source={{ uri: urlString }}
          style={{
            flex: 1
        }}
        />
      ) : (
       <ImageBackground
           source={require('../../assets/loading.png')}
           style={styles.backgroundImg}
         >
           <Text style={styles.loading}>Loading</Text>
         </ImageBackground>
      )}
    </View>

  );
};

export default PreviewScreen;

const styles = StyleSheet.create({
  backgroundImg: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  loading: {
    fontSize: 32,
    color: '#5581f7',
    fontWeight: 900,
    marginBottom: 80,
  },
});

