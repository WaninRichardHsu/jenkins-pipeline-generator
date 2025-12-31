#!/usr/bin/env node

import { program } from 'commander';
import inquirer from 'inquirer';
import fs from 'fs';
import path from 'path';

program
    .version('1.0.0')
    .description('Jenkins Pipeline Configuration Generator');

program
    .command('generate')
    .alias('gen')
    .description('Generate Jenkinsfile with interactive prompts')
    .option('-o, --output <path>', 'Output file path', 'Jenkinsfile')
    .action(async (options) =>
    {
        try
        {
            const answers = await inquirer.prompt([
                {
                    type: 'input',
                    name: 'projectCode',
                    message: '* 請輸入專案代碼',
                    default: 'HSF',
                    validate: (input) => input.trim() !== '' || 'Project code is required'
                },
                {
                    type: 'number',
                    name: 'pipelineTimeout',
                    message: '* 請輸入Jenkins Timeout 時間 (單位:minutes):',
                    default: 20,
                    validate: (input) => input > 0 || 'Must be greater than 0'
                },
                {
                    type: 'input',
                    name: 'gameConfig',
                    message: '* 請輸入Game Config Path(遊戲Config設定檔):',
                    default: 'Model.Cocos/assets/Json/GameConfig.json'
                },
                {
                    type: 'input',
                    name: 'buildTarget',
                    message: '* 請輸入Build Target:',
                    default: 'Model.Cocos'
                },
                {
                    type: 'input',
                    name: 'buildConfig',
                    message: '* 請輸入Build Config Path:',
                    default: 'Model.Cocos/BuildConfig.json'
                },
                {
                    type: 'input',
                    name: 'cocosVersion',
                    message: 'Cocos Engine Version:',
                    default: '3.8.3'
                },
                {
                    type: 'list',
                    name: 'environment',
                    message: 'Environment:',
                    choices: ['Test', 'Release'],
                    default: 'Test'
                },
                {
                    type: 'input',
                    name: 'bucketName',
                    message: 'GCP Bucket Name:',
                    default: 'ws-cocos-web-pdd5-slot-data'
                },
                {
                    type: 'input',
                    name: 'deployPath',
                    message: '* 請輸入Deploy Path(部署路徑):',
                    default: 'MahjongTag'
                },
                {
                    type: 'confirm',
                    name: 'forceConnect',
                    message: '* 請輸入Force Connect(是否強制設定連線 會將Config ConnectMode 設定為2):',
                    default: true
                }
            ]);

            const jenkinsfile = generateJenkinsfile(answers);
            const outputPath = path.resolve(options.output);

            fs.writeFileSync(outputPath, jenkinsfile, 'utf8');
            console.log(`\n建立 Jenkinsfile 成功，檔案位置: ${outputPath}`);

        } catch (error)
        {
            console.error('Error generating Jenkinsfile:', error.message);
            process.exit(1);
        }
    });

function generateJenkinsfile(config)
{
    return `@Library('ShareLib') _
jenkinsPipeline {
    PROJECT_CODE = '${config.projectCode}'
   
    PipelineTimeout = ${config.pipelineTimeout} //設定 Pipeline 最長執行時間(分鐘)
    /***
    **  GAME_CONFIG
    ***/
    GAME_CONFIG = '${config.gameConfig}'

    /***
    ** 	專案路徑
    ***/
    BUILD_TARGET = '${config.buildTarget}'
    /***
    ** 	Cocos專案路徑
    ***/    
    BUILD_CONFIG = '${config.buildConfig}'
    /***
    ** 	Cocos Engine 版本
    ***/       
    COCOS_VERSION = '${config.cocosVersion}'
    /***
    **  上傳到 GCP 的參數
    ***/
    CocosWebUploadGcp = [
        'Environment': '${config.environment}',
        //要佈署的目錄名稱(自動產稱)
        'BucketName': '${config.bucketName}',
        //要佈署的目錄名稱(自動產稱)
        'DeployPath': "${config.deployPath}",
        'ForceConnect': ${config.forceConnect}         
    ]
}
`;
}

program.parse(process.argv);

if (!process.argv.slice(2).length)
{
    program.outputHelp();
}
