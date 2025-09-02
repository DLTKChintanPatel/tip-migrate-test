
import { Injectable } from '@angular/core';
// MIGRATION: Replaced hlog with custom logger service
import { User } from './user';
import { AngularDataService } from '../dataservice/angularDataService.service';
import { UserLoginResponseDTO } from '../dataservice/dto/userLoginResponseDTO.model';
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
// MIGRATION: Fixed lodash import for esModuleInterop compatibility
import * as lodash from "lodash";

@Injectable({
    providedIn: 'root'
})
export class UserService {
    loginId: string = ''; //GE Alias or login from Postmessage
    postMessageData: UserLoginResponseDTO = {};
    userData: UserLoginResponseDTO = {};
    user: User,
    businessUnit: string;

    constructor(private angularDataService: AngularDataService) {
    }

    //TODO: Wrap this entier thing in a promise so we can reject it to force the router to re-resolve
    validateUser(initialData: UserLoginResponseDTO): Promise<User> {
        this.postMessageData = initialData;
        // TODO: Fix hlog usage - $log.info("PostMessageData from $localStorage is: ", this.postMessageData);
        if (!this.postMessageData) {
            throw ("NoPostMessageData");
        }
        // if (angular.isUndefined(this.postMessageData.serials) || (angular.isArray(this.postMessageData.serials) && this.postMessageData.serials.length === 0)) {  //Check for non-serialized.
        //     if (angular.isUndefined(this.postMessageData.lotQty) ||  (angular.isDefined(this.postMessageData.lotQty) && (this.postMessageData.lotQty === 0 || this.postMessageData.lotQty === null))){  //Check if the Lot Qty is set > 0.
        //         throw "The Lot Quantity value was not found or is equal to zero.  A non-serialized Work Order requires the Lot Quantity (lotQty) value to be greater than zero.";
        //     }
        // }

        this.loginId = this.postMessageData.loginId;  //GE Alias.
        this.businessUnit = this.postMessageData.businessUnit;

        // return REST.get(this).login(this.loginId, this.businessUnit).then(result => {
        //     return this.processResult(result);
        // });
        return this.processResult(this.postMessageData);
        /*
        I know the below is cut and pasted. someone can tweak this. but for future use remove it anywa
        TODO: remove after dev or incorporate it into a proper $httpBackend,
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

    processResult(result: UserLoginResponseDTO): Promise<User> {
        this.userData = result;
        // TODO: Fix hlog usage - $log.info('Login got ', this.userData);
        // $log.info('Login got ', JSON.stringify(this.userData));

        //mob: Quit on License Error
        //License mismatch against Version, CompanyId, or Overdue expiration passed 30 days:
        // - "License version is invalid"
        // - "Company Id is invalid"
        // - "License is over due pased 30 days. License expiration date"
        // - "Invalid license"" based on Modbit in licenseString for pre-7.8 version since there is no encryption
        return new Promise((resolve, reject) => {
            if ((this.userData.message) && (this.userData.messageType == "ERROR")) {
                // Adding in Validation Modal to inform user of failure in login (invalid saml user ID)
                showModal('#UserValidationMessage');
                $('#UserValidationMessage').find('#body').html(this.userData.message);
                reject(this.userData.message);
            }
    
            //mob: A delayed Warning and continue
            // - "License is expired with an Expiration date". Still within 30 days grace period without overageDelay (3 seconds hardcoded, overageDelayInSeconds = 0)
            // - "Overage Count Exceeded" with an overage delay of 3 or more seconds (overageDelayInSeconds >= 3 seconds )
            if ((this.userData.message && this.userData.messageType === "INFO") || (this.userData.overageDelayInSeconds > 0)){
                showModal('#licenseVerificationMessage');
                $('#licenseVerificationMessage').find('#body').html(this.userData.message);
                setTimeout(function () {
                    hideModal('#licenseVerificationMessage');
                }, (this.userData.overageDelayInSeconds > 0 ? this.userData.overageDelayInSeconds * 1000 : 3000));
            }
    
            if (!this.userData.isAuthenticated) {
                reject(this.userData.message);
            }
    
            if (!this.postMessageData.subStepOrder) {
                this.postMessageData.subStepOrder = 1;  //For Nonconformance, Proficy is not sending the subStepOrder
            }
    
            this.user = new User(lodash.merge({}, this.postMessageData, this.userData));
    
            // REST.get(this).updateLanguagePreferanceToDB();
    
            //Get User's preference data.  Future: Grid layouts, any splitter settings, hints, etc.
            //MRU for work orders, etc.
            //Rest.get(this).getMRU(loginid).then(.. {...  rest.get(this).setMRU(result.data)})
    
            // REST.get(this).getMRUfromDb("admin").then(mruData => {
            //     this.mruTempData = mruData.data.ldata,
    
            //     console.log(JSON.parse(this.mruTempData));
            //     // let a = JSON.parse(this.mruTempData);
            //     // REST.get(this).setMRUToDataService(a);
    
            //     // console.log("MRU GOT........",a.workorder);
            // });
    
            // REST.get(this).setMRUToDb().then(mruData1 => {
            //     let asd = mruData1.data,
            //     //REST.get(this).setMRU(this.mruTempData);
            //     console.log("MRU SETTTT........",asd);
            // });
    
            //TODO: email, 12/15/15 The business unit value from the postMessage takes precedence over the business unit pulled in the login process.   No other values from login should need to replace PostMessage values.
            //per above
            this.user.setBusinessUnit(this.postMessageData.businessUnit);
            this.angularDataService.setUser(this.user);
            resolve(this.user);

        });
    }
}

