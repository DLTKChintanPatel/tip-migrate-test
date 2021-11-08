'use strict';
import $log from 'hlog';
import User from './user';

const REST = new WeakMap();

class UserService {

    constructor(dataService,  $localStorage){
        REST.set(this,dataService);

        this.loginId = '';  //GE Alias or login from Postmessage
        this.postMessageData = {};
        this.userData = {};
        this.user = {};
        this.$localStorage = $localStorage;
        this.language;
        this.mruTempData;
    }


    //TODO: Wrap this entier thing in a promise so we can reject it to force the router to re-resolve
    validateUser(initialData){
        this.postMessageData = angular.fromJson(initialData);
        $log.info("PostMessageData from $localStorage is: ",this.postMessageData);
        if(!this.postMessageData){
            throw("NoPostMessageData");
        }
        // if (angular.isUndefined(this.postMessageData.serials) || (angular.isArray(this.postMessageData.serials) && this.postMessageData.serials.length === 0)) {  //Check for non-serialized.
        //     if (angular.isUndefined(this.postMessageData.lotQty) ||  (angular.isDefined(this.postMessageData.lotQty) && (this.postMessageData.lotQty === 0 || this.postMessageData.lotQty === null))){  //Check if the Lot Qty is set > 0. 
        //         throw "The Lot Quantity value was not found or is equal to zero.  A non-serialized Work Order requires the Lot Quantity (lotQty) value to be greater than zero.";
        //     }                    
        // }                
        
        this.loginId = this.postMessageData.loginID;  //GE Alias.
        this.businessUnit = this.postMessageData.businessUnit; 

        // return REST.get(this).login(this.loginId, this.businessUnit).then(result => {
        //     return this.processResult(result);
        // });
        return this.processResult(this.postMessageData);
        /*
        I know the below is cut and pasted. someone can tweak this. but for future use remove it anywa
        TODO: remove after dev or incorporate it into a proper $httpBackend
         */
        // if(this.postMessageData.dummyLogin){
        //     return REST.get(this).getHttp().get('./'+this.loginId+'.user.json').then(result => {
        //         return this.processResult(result);
        //     });
        // }else {
        //     return REST.get(this).login(this.loginId, this.businessUnit).then(result => {
        //         return this.processResult(result);
        //     });
        // }
    }

    processResult(result){
        this.userData = result;
        $log.info('Login got ', angular.fromJson(this.userData));
       // $log.info('Login got ', JSON.stringify(this.userData));

        //mob: Quit on License Error
        //License mismatch against Version, CompanyId, or Overdue expiration passed 30 days:
        // - "License version is invalid"
        // - "Company Id is invalid"
        // - "License is over due pased 30 days. License expiration date"
        // - "Invalid license"" based on Modbit in licenseString for pre-7.8 version since there is no encryption
        if ((this.userData.message) && (this.userData.messageType == "ERROR")) {
            throw this.userData.message;
        }

        //mob: A delayed Warning and continue
        // - "License is expired with an Expiration date". Still within 30 days grace period without overageDelay (3 seconds hardcoded, overageDelayInSeconds = 0)
        // - "Overage Count Exceeded" with an overage delay of 3 or more seconds (overageDelayInSeconds >= 3 seconds )
        if ((this.userData.message) || (this.userData.overageDelayInSeconds > 0)) {
            angular.element('#licenseVerificationMessage').modal('show');
            angular.element('#licenseVerificationMessage').find('#body').html(this.userData.message);
            setTimeout(function () {
                angular.element('#licenseVerificationMessage').modal('hide');
            }, (this.userData.overageDelayInSeconds > 0 ? this.userData.overageDelayInSeconds*1000 : 3000));
        }

        if (!this.userData.isAuthenticated) {
            throw this.userData.message;
        }

        if(!this.postMessageData.subStepOrder) {
            this.postMessageData.subStepOrder = 1;  //For Nonconformance, Proficy is not sending the subStepOrder
        }

        this.user = new User(angular.merge({}, this.postMessageData, this.userData), this.$localStorage);
        this.userId = this.userData.loginId;
        console.log("LogedIn UserId",this.userId);
        let loginIdObj ={loginId:this.userId};

        // REST.get(this).updateLanguagePreferanceToDB();

        REST.get(this).getLanguagePreferenceFromDB(loginIdObj).then(result =>{
            console.log("PREFERED LANGUAGE",result.data);
                // console.log("LDATA",JSON.parse(resultLang.data.ldata));
                let tempLData = JSON.parse(result.data.ldata);
                let langObj = {}
                let mruObj = {}
                if(result.data.langList) {
                    result.data.langList.forEach(language => {
                        if (language.isEnabled == true) {
                            tempLData = {language: language.langLocale}
                        }
                    });
                }
                if(tempLData == null){
                    mruObj = {
                        workorder: [], 
                    }
                    langObj = {
                    language: 'en_US'
                    }
                    tempLData = {workorder: [],language: 'en_US'}
                }else{
                    langObj = {
                        language: tempLData.language
                    }
                }
                REST.get(this).getLanguage(langObj).then(resultLang => {
                    this.language = resultLang.data;
                    REST.get(this).setLanguage(this.language);
                    //alert("usersvc",this.language);
                    // console.log(this.language);
                });
                console.log("tempLData",tempLData);
                REST.get(this).setMRUToDataService(tempLData);   
        });
        //Get User's preference data.  Future: Grid layouts, any splitter settings, hints, etc.
        //MRU for work orders, etc. 
        //Rest.get(this).getMRU(loginid).then(.. {...  rest.get(this).setMRU(result.data)})        

        // REST.get(this).getMRUfromDb("admin").then(mruData => {
        //     this.mruTempData = mruData.data.ldata;

        //     console.log(JSON.parse(this.mruTempData));
        //     // let a = JSON.parse(this.mruTempData);
        //     // REST.get(this).setMRUToDataService(a);
            
        //     // console.log("MRU GOT........",a.workorder);
        // });

        // REST.get(this).setMRUToDb().then(mruData1 => {
        //     let asd = mruData1.data;
        //     //REST.get(this).setMRU(this.mruTempData);
        //     console.log("MRU SETTTT........",asd);
        // });
        
        //flush storage
        this.$localStorage.$reset();

        //TODO: email, 12/15/15 The business unit value from the postMessage takes precedence over the business unit pulled in the login process.   No other values from login should need to replace PostMessage values.
        //per above
        this.user.setBusinessUnit(this.postMessageData.businessUnit);

        REST.get(this).setUser(this.user);

        return this.user;
    }


    static factory(dataService, $localStorage) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new UserService(dataService,$localStorage);
    }
}

export default UserService;
