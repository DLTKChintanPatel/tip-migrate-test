// LINT_TAG BBF76A8837DB76A7BA94538CE2863EF4885C73E5E5D81ED11199AC1034A8CD60
﻿'use strict';
import $log from 'hlog';

const HTTP = new WeakMap();
const Q = new WeakMap();
const USER = new WeakMap();

class DataService {
    constructor ($q, $http, restService) {
        this.API_BASE_URL = restService.getUrl();
        Q.set(this, $q);

        HTTP.set(this, $http);
        this.xhr = 0;
        this.languageObject = null;
        this.MRU;
    }
   
    isUndefinedOrNull(obj) {
        return !angular.isDefined(obj) || obj === null;
    }

    /* FOR DUMMY */
    getHttp() {
        return HTTP.get(this);
    }
    setUser(user) {
        USER.set(this, user);
    }
    getUser() {
        return USER.get(this);
    }

    getLanguageListFromServer(){
        return this.doPut('getLanguages',{});
    }

    updateLanguagePreferenceToDB(language){

        this.MRU.language = language
        let a= JSON.stringify(this.MRU);
        let MRUObj = {loginId:this.getUser().getUserData().loginId,language: a};
        return this.doPut('updateLanguagePreferance',MRUObj);
    }

    getLanguagePreferenceFromDB(loginIdObj){
        return this.doPut('getLanguagePreferance', loginIdObj, true);
    }


    setLanguage(lang){
        // alert("ds  "+lang);
        this.languageObject = lang;
    }
    returnLanguage(){
        return this.languageObject;    
    }
    getLanguage(language){
        return this.doPut('iframe/getLangProps', language, true);
    }

    setMRUToDataService(mruData){
        this.MRU = mruData; 
    }

    setMRU(mruType,mruInfo){
        console.log("SETTTTT");
        console.log("mruData2: ",this.MRU);
        if(mruType == "workorder"){
            if(this.MRU.workorder.length < 8)
            {
                if(!(this.MRU.workorder.includes(mruInfo))){
                    this.MRU.workorder.unshift(mruInfo)
                }
                
            }
            else
            {   
                if(!(this.MRU.workorder.includes(mruInfo))){
                    this.MRU.workorder.unshift(mruInfo);
                    this.MRU.workorder.pop();
                }
            }
         }
    }

    getMRU() {
        return this.MRU;
    }

     setMRUToDb(){
        var abs = JSON.stringify(this.MRU);
        let a={loginId: this.getUser().getUserData().loginId,
            lData: abs
        };
        return this.doPut('setMRUList',a);
    }

    getMRUfromDb(loginId){
        
        return this.doPut('getMRUList',{"loginId": "admin"});
    }


    changePassword(userInfo){
        
        return this.doPut('changePassword',userInfo);
    }

    getBUObject(businessUnit){
        return this.doPut("getBUObj",businessUnit);
    }

    getBUList(loginId){
        return this.doPut('changeBU',loginId);    
    }

    setDefaultBusinessUnit(BUInfo){
        return this.doPut('setDefaultBU',BUInfo);
    }

    updateRequests(hideLoadPanel) {
        if (this.isUndefinedOrNull(hideLoadPanel) || (angular.isDefined(hideLoadPanel) && hideLoadPanel == false)) {
            this.xhr++;
            $("#myLoadPanel").dxLoadPanel("instance").show();
        }
    }
    updateReponses(hideLoadPanel) {
        if (this.isUndefinedOrNull(hideLoadPanel) || (angular.isDefined(hideLoadPanel) && hideLoadPanel == false)) {
            this.xhr--;
            if (this.xhr < 0)
                this.xhr = 0;
            if (this.xhr == 0) {
                $("#myLoadPanel").dxLoadPanel("instance").hide();                
            }
        }                    
    }
    //Make the put a synchronous call to server to workaround the page closing.  Used on onbeforeUnload event.
    doSyncPut(api, queryData, hideLoadPanel) {
        const url = this.API_BASE_URL + api;
        const queryJson = angular.toJson(queryData);
        $log.info('DataService::doSyncPut Url and parameters: ', [url, queryData]);
        this.updateRequests(hideLoadPanel);

        $.ajax({
            type: 'PUT',
            async: false,
            url: url,
            dataType: 'json',
            headers: { 
                'Accept': 'application/json',
                'Content-Type': 'application/json' 
            },            
            data: queryJson,
            success: () => {
                this.updateReponses(hideLoadPanel);
                //return data;                                        
            },
            error: (xhr, status, error) => {
                $log.error('Server Request Error: ', error);
                this.updateReponses(hideLoadPanel);  
                return error;              
            }
        });
    }
    
    doPut(api, queryData, hideLoadPanel) {
        const url = this.API_BASE_URL + api;
        const queryJson = angular.toJson(queryData);
        $log.info('DataService::doPut Url and parameters: ', [url, queryData]);
        this.updateRequests(hideLoadPanel);
        return HTTP.get(this).put(url, queryJson).then(data =>{
            this.updateReponses(hideLoadPanel);
            return data;                        
        }, response =>{            
            $log.error('Server Request Error: ', response);
             $log.info('response: ', response.statusText);
             if(response.statusText == 'Unauthorized'){
                 alert("You are not logged in. Please login!");
                 window.location.replace("index.html");
             }
            this.updateReponses(hideLoadPanel);
            return Q.get(this).reject(response); 
        });
    }

    //    @RequestMapping(value = "/memo", method = RequestMethod.PUT)
    //public @ResponseBody MemoResponseDTO receivingCorrectiveAction(@RequestBody MemoRequestDTO req) {
    getMemo(memoRequestDto) {
        if (this.isUndefinedOrNull(memoRequestDto.businessUnit)) {
            throw 'getMemo::memoRequestDto missing businessUnit';
        }
        if (this.isUndefinedOrNull(memoRequestDto.moduleType)) {
            throw 'getMemo::memoRequestDto missing moduleType';
        }
        if (this.isUndefinedOrNull(memoRequestDto.rStatus)) {
            throw 'getMemo::memoRequestDto missing rStatus';
        }
        if (this.isUndefinedOrNull(memoRequestDto.mtsn)) {
            throw 'getMemo::memoRequestDto missing mtsn';
        }

        return this.doPut('memo', memoRequestDto, true);
    }
    
    //    @RequestMapping(value = "/memoAudit", method = RequestMethod.PUT)
    //public @ResponseBody MemoResponseDTO getMemoAudit(@RequestBody MemoRequestDTO req) {
    getMemoAudit(memoRequestDto) {
        if (this.isUndefinedOrNull(memoRequestDto.businessUnit)) {
            throw 'getMemo::memoRequestDto missing businessUnit';
        }
        if (this.isUndefinedOrNull(memoRequestDto.moduleType)) {
            throw 'getMemo::memoRequestDto missing moduleType';
        }
        if (this.isUndefinedOrNull(memoRequestDto.mtsn)) {
            throw 'getMemo::memoRequestDto missing mtsn';
        }

        return this.doPut('memoAudit', memoRequestDto, true);
    }

    login(loginId, businessUnit) {
        return this.doPut('iframe/login', { "loginId": loginId, "businessUnit": businessUnit });
    }
    logout(loginId, businessUnit, sync) {
        if (sync) {  //Force the call to be a synchronous call to server to workaround the page closing.  Used on onbeforeUnload event.
            return this.doSyncPut('iframe/logout', { "loginId": loginId, "businessUnit": businessUnit });
        } else {
            return this.doPut('iframe/logout', { "loginId": loginId, "businessUnit": businessUnit });
        }
    }

    getAdhocAttachment(attachmentRequest) {
        return this.doPut('getAttachment', attachmentRequest, true);
    }    
  
    //TODO lgh 2/9/2016: This should really be in an attachment service. Need to break up the attachmentBar.js into a service and have the component call into that
    copyAttachments(attachmentCopyRequestDTO) {
        return this.doPut('copyAttachments', attachmentCopyRequestDTO);    
    }
    
    lockRecord(qryParms) {
        return this.doPut('lockRecord', qryParms);         
    }
    unLockRecord(qryParms, sync) {
        if (sync) {  //Force the call to be a synchronous call to server to workaround the page closing.  Used on onbeforeUnload event.
            return this.doSyncPut('unLockRecord', qryParms);
        } else {
            return this.doPut('unLockRecord', qryParms);
        }                
    }

    //@RequestMapping(value = "/AssetManagement/getAsset", method = RequestMethod.PUT)
    //public AssetResponseDTO getAsset(AssetRequestDTO assetRequest) {
    getAsset(request) {
        return this.doPut('AssetManagement/getAsset', request);
    }
    
    //@RequestMapping(value = "/AssetManagement/getLocationCodes", method = RequestMethod.PUT)
    //public LocationCodeResponseListDTO getLocationCodes(LocationCodeRequestDTO locationCodeRequest) {
    getLocationCodes(request) {
        return this.doPut('AssetManagement/getLocationCodes', request);
    }
    
    //@RequestMapping(value = "/AssetManagement/updateLocations", method = RequestMethod.PUT)
    //public AssetResponseDTO updateLocations(AssetSaveRequestListDTO assetSaveRequestList) {
    updateLocations(request) {
        return this.doPut('AssetManagement/updateLocations', request);
    }

    //@RequestMapping(value = "/AssetManagement/checkOutAssets", method = RequestMethod.PUT)
    //public AssetResponseDTO checkOutAssets(AssetSaveRequestListDTO assetSaveRequestList) {
    checkOutAssets(request) {
        return this.doPut('AssetManagement/checkOutAssets', request);
    }

    //@RequestMapping(value = "/AssetManagement/checkInAssets", method = RequestMethod.PUT)
    //public AssetResponseDTO checkInAssets(AssetSaveRequestListDTO assetSaveRequestList) {
    checkInAssets(request) {
        return this.doPut('AssetManagement/checkInAssets', request);
    }
    
    //@RequestMapping(value = "/AssetManagement/getGtStatuses", method = RequestMethod.PUT)
    //public GtStatusResponseListDTO getGtStatuses(GtStatusRequestDTO gtStatusRequestDTO)
    getGtStatuses(request) {
        return this.doPut('AssetManagement/getGtStatuses', request);
    }
    
    //@RequestMapping(value = "/AssetManagement/getGtToolCriticalities", method = RequestMethod.PUT)
    //public GtToolCriticalityResponseListDTO getGtToolCriticalities(GtToolCriticalityRequestDTO gtToolCriticalityRequestDTO)
    getGtToolCriticalities(request) {
        return this.doPut('AssetManagement/getGtToolCriticalities', request);
    }
    
    //@RequestMapping(value = "/AssetManagement/getStockRoomLocations", method = RequestMethod.PUT)
    //public StockRoomLocationResponseListDTO getStockRoomLocations(StockRoomRequestDTO stockRoomLocationRequestDTO)
    getStockRoomLocations(request) {
        return this.doPut('AssetManagement/getStockRoomLocations', request);
    }

    //@RequestMapping(value = "/AssetManagement/getWorkOrderOperations ", method = RequestMethod.PUT)
    //public WorkOrderOperationResponseListDTO getWorkOrderOperations(WorkOrderOperationRequestDTO workOrderOperationRequestDTO)
    getWorkOrderOperations (request) {
        return this.doPut('AssetManagement/getWorkOrderOperations ', request);
    }
    
    //@RequestMapping(value = "/AssetManagement/updateAssetsUsageWO ", method = RequestMethod.PUT)
    //public AssetResponseDTO updateAssetsUsageWO (AssetUsageSaveRequestListDTO assetSaveRequestList) {
    updateAssetsUsageWO (request) {
        return this.doPut('AssetManagement/updateAssetsUsageWO ', request);
    }

    //@RequestMapping(value = "/AssetManagement/getAssetUsageIpSns ", method = RequestMethod.PUT)
    //public List<AssetUsageIpSNResponseDTO> getAssetUsageIpSns(AssetUsageIpSnRequestDTO assetUsageIpSnRequestDTO)
    getAssetUsageIpSns (request) {
        return this.doPut('AssetManagement/getAssetUsageIpSns', request);
    }
    
    //@RequestMapping(value = "/AssetManagement/getAssetUsageIpCriteria ", method = RequestMethod.PUT)
    //public List<AssetUsageIpCriteriaResponseDTO> getAssetUsageIpCriteria(AssetUsageIpCriteriaRequestDTO assetUsageIpCriteriaRequestDTO)
    getAssetUsageIpCriteria (request) {
        return this.doPut('AssetManagement/getAssetUsageIpCriteria', request);
    }
    
    //@RequestMapping(value = "/AssetManagement/updateAssetsUsageIP", method = RequestMethod.PUT)
    //public AssetResponseDTO updateAssetsUsageIP (AssetUsageSaveRequestListDTO assetSaveRequestList) {
    updateAssetsUsageIP (request) {
        return this.doPut('AssetManagement/updateAssetsUsageIP', request);
    }

    handHeldUpdateLocations(request){
        return this.doPut('HandHeldAssetManagement/updateLocations', request);
    }

    handHeldCheckOutTools(request){
        return this.doPut('HandHeldAssetManagement/checkOutTools', request);
    }

    getHandHeldToolUsageOperation(request){
        return this.doPut('HandHeldAssetManagement/getHandHeldToolUsageOperation', request);
    }

    handHeldUpdateAssetsUsageWO(request){
        return this.doPut('HandHeldAssetManagement/handHeldToolUsageUpdateWO', request);
    }

    getHandHeldToolUsageOperationAndIpSn(request){
         return this.doPut('HandHeldAssetManagement/getHandHeldToolUsageOperationAndIpSn', request);
    }

    handHeldUpdateAssetsUsageIP(request){
        return this.doPut('HandHeldAssetManagement/updateAssetsUsageIP', request);
    }

    getBusinessUnitForCheckIn(request){
        return this.doPut('HandHeldAssetManagement/getBusinessUnitForCheckIn', request);
    }

    handHeldAssetCheckIn(request){
        return this.doPut('HandHeldAssetManagement/checkInAssets', request);
    }

    handHeldLogOut(request){
        return this.doPut('HandHeldAssetManagement/logOut', request);
    }

    springLogout(){
        return this.doPut('j_spring_security_logout',{});
    }

    getSystemProperties(qryParms) {
        return this.doPut('authorize', qryParms);
    }
    
    static factory($q, $http, restService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new DataService($q, $http, restService);
    }
}

DataService.factory.$inject = ['$q', '$http', 'restService'];
export default DataService;
