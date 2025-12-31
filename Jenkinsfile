@Library('ShareLib') _
jenkinsPipeline {
    PROJECT_CODE = 'HSF'
   
    PipelineTimeout = 20 //設定 Pipeline 最長執行時間(分鐘)
    /***
    **  GAME_CONFIG
    ***/
    GAME_CONFIG = 'Model.Cocos/assets/Json/GameConfig.json'

    /***
    ** 	專案路徑
    ***/
    BUILD_TARGET = 'Model.Cocos'
    /***
    ** 	Cocos專案路徑
    ***/    
    BUILD_CONFIG = 'Model.Cocos/BuildConfig.json'
    /***
    ** 	Cocos Engine 版本
    ***/       
    COCOS_VERSION = '3.8.3'
    /***
    **  上傳到 GCP 的參數
    ***/
    CocosWebUploadGcp = [
        'Environment': 'Test',
        //要佈署的目錄名稱(自動產稱)
        'BucketName': 'ws-cocos-web-pdd5-slot-data',
        //要佈署的目錄名稱(自動產稱)
        'DeployPath': "MahjongTag",
        'ForceConnect': true         
    ]
}
