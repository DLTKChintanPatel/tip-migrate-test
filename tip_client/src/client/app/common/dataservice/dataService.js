'use strict';
import $log from '../../../hiram-logger.js';

const HTTP = new WeakMap();
const Q = new WeakMap();
const USER = new WeakMap();

import NonconformanceListRequestDto from './dataTransferObject/nonconformanceListRequestDto';

class DataService {
    constructor($q, $http, restService) {
        this.API_BASE_URL = restService.getUrl();
        Q.set(this, $q);

        HTTP.set(this, $http);
        this.xhr = 0;

        //Exclusion list to do not show server connectivity error message on specific server call
        this.exclusionList = new Map();
        this.exclusionList.set("setGridLayout","setGridLayout");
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
        //if (api === 'traceableConfiguration/configurationApplyChanges')
        //    debugger;
        $log.info('DataService::doPut Url and parameters: ', [url, queryData]);
        this.updateRequests(hideLoadPanel);
        return HTTP.get(this).put(url, queryJson).then(data => {
            this.updateReponses(hideLoadPanel);
            return data;
        }, response => {
            $log.error('Server Request Error: ', response);
            this.updateReponses(hideLoadPanel);
            if(!this.isExcludedApi(api)){
                $('#serverConnectivityMessage').modal('show');	//Show warning on connection error 
            }
            return Q.get(this).reject(response);
        });
        /*
        var promise = HTTP.get(this).put(url, queryData).then( result => {


            if(!angular.isObject(result) || !angular.isDefined(result.message)
            || angular.equals(result.message,'Service failed due to unexpected exception.')){
                throw 'Error executing put '+url+' with parameters '+angular.fromJson(queryData)+', ERROR: ',angular.fromJson(result);
            }

            //return the result that will get picked up in the callers "then"
            return result;
        });

        //return the promise
        return promise;
    */
    }

    doPost(api, queryData, hideLoadPanel) {
        const url = this.API_BASE_URL + api;
        const queryJson = angular.toJson(queryData);
        $log.info('DataService::doPost Url and parameters: ', [url, queryData]);
        this.updateRequests(hideLoadPanel);
        return HTTP.get(this).post(url, queryJson).then(data => {
            this.updateReponses(hideLoadPanel);
            return data;
        }, response => {
            $log.error('Server Request Error: ', response);
            this.updateReponses(hideLoadPanel);
            if(!this.isExcludedApi(api)){
                $('#serverConnectivityMessage').modal('show');	//Show warning on connection error 
            }
            return Q.get(this).reject(response);
        });

    }

    isExcludedApi(api){
        return this.exclusionList.has(api)? true : false;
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
    getNonConformanceReassignPersonOrApprovalGroup(queryData) {
        return this.doPut('findPersonOrApprGrp', queryData);
    }
    getIpInspectionListing() {
        return this.doPut('IPInspectionListing', this.getUser().getUserData());
    }
    getCommonCriteriaLookup() {
        return this.doPut('commonCriteriaLookup', this.getUser().getUserData());
    }
    getSingleCommonCriteriaLookup(qryParms) {
        return this.doPut('singleCommonCriteriaLookup', qryParms);
    }
    getTcListing(qryParms) {
        return this.doPut('getTraceableConfigurationList', qryParms);
    }
    getIpInspectionDetails(qryParms) {
        return this.doPut('IPInspection', qryParms);
    }
    getTcSetup(qryParms) {
        return this.doPut('traceableConfiguration/setup', qryParms);
    }
    getTcDetail(qryParms) {
        return this.doPut('traceableConfiguration/get', qryParms);
    }
    getDrillUpDetails(qryParms) {
        return this.doPut('traceableConfiguration/drillUp', qryParms);
    }
    getTcDetailDropdowns(qryParms) {
        return this.doPut('traceableConfiguration/getPickListValues', qryParms);
    }
    getSnPwadmin(params) {
        return this.doPut('getSnPwadmin', params);
    }
    getSnSetup(params) {
        return this.doPut('getSnSetup', params);
    }
    getViewConfiguation(qryParms) {
        return this.doPut('viewTracableConfiguration', qryParms);
    }
    getCheckDeviceApproval(qryParms) {
        return this.doPut('checkDeviceApproval', qryParms);
    }
    getapproveDeviceApproval(qryParms) {
        return this.doPut('approveDeviceApproval', qryParms);
    }
    getIpInspectionDetailsMemo(qryParms) {
        return this.doPut('IPInspection/memotext', qryParms, true);
    }
    getOperation(qryParms) {
        return this.doPut('getOperationCode', qryParms);
    }
    getSupplierFromReceiver(params) {
        return this.doPut('testInspect/getSupplierFromReceiver', params, false);
    }
    getSupplierSiteCodes(params) {
        return this.doPut('testInspect/getSupplierSiteCodes', params, false);
    }
    getTestInspectList(qryParms) {
        return this.doPut('testinspect/gettestinspectlist', qryParms);
    }
    checkTcLlDups(qryParms) {
        return this.doPut('traceableConfiguration/checkDupSNPNinLL', qryParms);
    }
    checkLowerLevelRowInputs(qryParms) {
        return this.doPut('traceableConfiguration/validateLowerLevelRowInputs ', qryParms);
    }
    checkLowerLevelLotHeatData(qryParms) {
        return this.doPut('traceableConfiguration/populateLowerLevelLotHeatData ', qryParms);
    }
    validateLowerLevel(qryParms) {
        return this.doPut('traceableConfiguration/validateLowerLevel', qryParms);
    }
    getStandardRemarkData(moduleType) {
        const params = {
            businessUnit: this.getUser().getUserData()['businessUnit'],
            masterBusinessUnit: this.getUser().getUserData()['masterBusinessUnit'],
            module: moduleType
        };
        return this.doPut('getStandardRemarks', params);
    }
    getStandardRemarkMemo(qryParms) {
        return this.doPut('memo', qryParms, true);
    }
    getIPInstructionsTextList(qryParms) {
        return this.doPut('IPInspection/instructionslist', qryParms);
    }
    //mwi 4/14/16 ID#31946 
    getIpToolUsage(ipsn, critCode) {
        const params = {
            businessUnit: this.getUser().getUserData()['businessUnit'],
            ipsn: ipsn,
            critCode: critCode
        };
        return this.doPut('getIpToolUsage', params, true);
    }
    login(loginId, businessUnit) {
        return this.doPut('iframe/login', { "loginId": loginId, "businessUnit": businessUnit });
    }
    logout(loginId, businessUnit, loginSessionID, sync) {
        if (sync) {  //Force the call to be a synchronous call to server to workaround the page closing.  Used on onbeforeUnload event.
            return this.doSyncPut('iframe/logout', { "loginId": loginId, "businessUnit": businessUnit, "loginSessionID": loginSessionID });
        } else {
            return this.doPut('iframe/logout', { "loginId": loginId, "businessUnit": businessUnit, "loginSessionID": loginSessionID });
        }
    }

    //Start NcDispositionManagerController

    //@RequestMapping(value = "/getDispositionManagerData", method = RequestMethod.PUT)
    //public List<NonconformanceDispositionManagerDTO> getDispositionManagerData(@RequestBody NonconformanceGetRequestDTO request){
    getDispositionManagerData(nonconformanceGetRequestDTO) {
        if (nonconformanceGetRequestDTO.businessUnit
            && nonconformanceGetRequestDTO.loginId
            && nonconformanceGetRequestDTO.ncsn) {
            return this.doPut('getDispositionManagerData', nonconformanceGetRequestDTO);
        } else {
            $log.error('missing parameter in getDispositionManagerData', nonconformanceGetRequestDTO);
            throw 'missing parameter in getDispositionManagerData';
        }
    }

    //@RequestMapping(value = "/getDispositionManagerAuditData", method = RequestMethod.PUT)
    //public List<NonconformanceDispositionManagerDTO> getDispositionManagerAuditData(@RequestBody NonconformanceGetRequestDTO request){
    getDispositionManagerAuditData(nonconformanceGetRequestDTO) {
        if (nonconformanceGetRequestDTO.businessUnit
            && nonconformanceGetRequestDTO.loginId
            && nonconformanceGetRequestDTO.ncsn) {
            return this.doPut('getDispositionManagerAuditData', nonconformanceGetRequestDTO);
        } else {
            $log.error('missing parameter in getDispositionManagerAuditData', nonconformanceGetRequestDTO);
            throw 'missing parameter in getDispositionManagerAuditData';
        }
    }

    //@RequestMapping(value = "/insertDispositionManagerData", method = RequestMethod.PUT)
    //public List<NonconformanceDispositionManagerDTO> insertDispositionManagerData(@RequestBody NcDispositionManagerSaveRequestDTO request){
    insertDispositionManagerData(ncDispositionManagerSaveRequestDTO) {
        return this.doPut('insertDispositionManagerData', ncDispositionManagerSaveRequestDTO);
    }

    //@RequestMapping(value = "/saveDispositionManagerData", method = RequestMethod.PUT)
    //public List<NonconformanceDispositionManagerDTO> saveDispositionManagerData(@RequestBody NcDispositionManagerSaveRequestDTO request){
    saveDispositionManagerData(ncDispositionManagerSaveRequestDTO, cleanup) {
        if (cleanup) {  //Force the call to be a synchronous call to server to workaround the page closing.  Used on onbeforeUnload event.

            return this.doSyncPut('saveDispositionManagerData/cleanup', ncDispositionManagerSaveRequestDTO);  //cleanup performs closureSave, unlock and logout.
        } else {

            return this.doPut('saveDispositionManagerData', ncDispositionManagerSaveRequestDTO);
        }
    }

    //@RequestMapping(value = "/updateDispositionManagerData", method = RequestMethod.PUT)
    //public List<NonconformanceDispositionManagerDTO> updateDispositionManagerData(@RequestBody NcDispositionManagerSaveRequestDTO request){
    updateDispositionManagerData(ncDispositionManagerSaveRequestDTO) {
        return this.doPut('updateDispositionManagerData', ncDispositionManagerSaveRequestDTO);
    }

    //@RequestMapping(value = "/updateDispositionLine", method = RequestMethod.PUT)
    //public List<NonconformanceDispositionManagerDTO> updateDispositionLine(@RequestBody NcDispositionManagerSaveRequestDTO request){
    updateDispositionLine(ncDispositionManagerSaveRequestDTO) {
        return this.doPut('updateDispositionLine', ncDispositionManagerSaveRequestDTO);
    }

    //@RequestMapping(value = "/insertDisposition", method = RequestMethod.PUT)
    //public Boolean insertDisposition(@RequestBody NcDispositionManagerDispositionSaveRequestDTO request){
    insertDisposition(ncDispositionManagerSaveRequestDTO) {
        return this.doPut('insertDisposition', ncDispositionManagerSaveRequestDTO);
    }

    //Stop NcDispositionManagerController

    // Start NonconformanceClosureController

    //@RequestMapping(value = "/getNonconformanceClosureInfo", method = RequestMethod.PUT)
    //public NonconformCloseResponseDTO getNonconformanceClosureInfo(@RequestBody NonconformCloseRequestDTO request){
    nonconformanceClosureGet(nonconformCloseRequestDto) {
        if (nonconformCloseRequestDto.businessUnit
            && nonconformCloseRequestDto.loginId
            && nonconformCloseRequestDto.ncNumber
            && nonconformCloseRequestDto.securityGroups) {
            return this.doPut('getNonconformanceClosureInfo', nonconformCloseRequestDto);
        } else {
            $log.error('missing parameter in getNonconformanceClosureInfo', nonconformCloseRequestDto);
            throw 'missing parameter in getNonconformanceClosureInfo';
        }
    }

    getNonconformancePwadmin(params) {
        return this.doPut('getNonconformancePwadmin', params);
    }

    //@RequestMapping(value = "/nonconformanceClosureSave", method = RequestMethod.PUT)
    //public NonconformCloseSaveResponseDTO nonconformanceClosureSave(@RequestBody NonconformCloseSaveRequestDTO request){
    nonconformanceClosureSave(nonconformCloseSaveRequestDto, cleanup) {
        if (cleanup) {  //Force the call to be a synchronous call to server to workaround the page closing.  Used on onbeforeUnload event.
            return this.doSyncPut('nonconformanceClosureCleanup', nonconformCloseSaveRequestDto);  //cleanup performs closureSave, unlock and logout.
        } else {
            return this.doPut('nonconformanceClosureSave', nonconformCloseSaveRequestDto);
        }
    }

    //@RequestMapping(value = "/processToClose", method = RequestMethod.PUT)
    //public NonconformProcessToCloseResponseDTO processToClose(@RequestBody NonconformProcessToCloseRequestDTO request){
    NonconformanceClosureProcessToClose(nonconformProcessToCloseRequestDto) {
        return this.doPut('processToClose', nonconformProcessToCloseRequestDto);
    }

    // Stop NonconformanceClosureController

    // Start NonconformanceController
    //@RequestMapping(value = "/Nonconformances/CreateFromLinked", method = RequestMethod.PUT)
    //public @ResponseBody NonconformanceDTO createNonconformanceFromLinked(@RequestBody NonconformanceLinkedCreateRequestDTO aRequest) {
    nonconformanceCreateFromLinked(request) {
        return this.doPut('Nonconformances/CreateFromLinked', request);
    }

    //@RequestMapping(value = "/Nonconformances/Create", method = RequestMethod.PUT)
    //public @ResponseBody NonconformanceDTO createNonconformance(@RequestBody NonconformanceDTO aRequest) {
    nonconformanceCreate(request) {
        return this.doPut('Nonconformances/Create', request);
    }

    //@RequestMapping(value = "/Nonconformances/Update", method = RequestMethod.PUT)
    //public @ResponseBody NonconformanceDTO updateNonconformance(@RequestBody NonconformanceDTO aRequest) {
    nonconformanceUpdate(request, cleanup) {
        if (cleanup) {  //Force the call to be a synchronous call to server to workaround the page closing.  Used on onbeforeUnload event.
            return this.doSyncPut('Nonconformances/cleanup', request);  //cleanup performs save (update), unlock and logout.
        } else {
            return this.doPut('Nonconformances/Update', request);
        }
    }

    //@RequestMapping(value = "/Nonconformances/Get", method = RequestMethod.PUT)
    //public @ResponseBody NonconformanceDTO getNonconformance(@RequestBody NonconformanceGetRequestDTO aRequest) {
    getNonConformances(request) {
        return this.doPut('Nonconformances/Get', request);
    }

    //@RequestMapping(value = "/Nonconformances/Lock", method = RequestMethod.PUT)
    //public @ResponseBody RecordLockingResponseDTO lockNonconformance(@RequestBody NonconformanceGetRequestDTO aRequest) {
    nonconformanceLock(nonconformanceGetRequestDto) {
        return this.doPut('Nonconformances/Lock', nonconformanceGetRequestDto);
    }

    //@RequestMapping(value = "/Nonconformances/Unlock", method = RequestMethod.PUT)
    //public @ResponseBody RecordLockingResponseDTO unlockNonconformance(@RequestBody NonconformanceGetRequestDTO aRequest) {
    nonconformanceUnlock(nonconformanceGetRequestDto) {
        return this.doPut('Nonconformances/Unlock', nonconformanceGetRequestDto);
    }

    //@RequestMapping(value = "/Nonconformances/ProcessToNextStatus", method = RequestMethod.PUT)
    //public @ResponseBody NonconformanceDTO processToNextStatus(@RequestBody NonconformanceDTO aRequest) {
    nonconformanceProcessToNextStatus(request) {
        return this.doPut('Nonconformances/ProcessToNextStatus', request);
    }

    //@RequestMapping(value = "/Nonconformances/getNcType", method = RequestMethod.PUT)
    //public @ResponseBody NcType getNcType(@RequestBody NcTypeRequestDTO aRequest) {
    nonconformanceGetNcType(request) {
        return this.doPut('Nonconformances/getNcType', request);
    }

    //@RequestMapping(value = "/Nonconformances/DefectCodes", method = RequestMethod.PUT)
    //public @ResponseBody List<DefectCodeResponseDTO> getDefectCodes(@RequestBody SimpleCodeRequestDTO aRequest) {
    nonconformanceDefectCodes(request) {
        return this.doPut('Nonconformances/DefectCodes', request);
    }

    //@RequestMapping(value = "/Nonconformances/DispositionCodes", method = RequestMethod.PUT)
    //public @ResponseBody List<DispositionCodeResponseDTO> getDispositionCodes(@RequestBody SimpleCodeRequestDTO aRequest) {
    nonconformanceDispositionCodes(request) {
        return this.doPut('Nonconformances/DispositionCodes', request);
    }

    //@RequestMapping(value = "/Nonconformances/DefectLocations", method = RequestMethod.PUT)
    //public @ResponseBody List<DefectLocationResponseDTO> getDefectLocations(@RequestBody SimpleCodeRequestDTO aRequest) {
    nonconformanceDefectLocations(request) {
        return this.doPut('Nonconformances/DefectLocations', request);
    }

    //@RequestMapping(value = "/PortalNonconformances", method = RequestMethod.PUT)
    //public @ResponseBody List<PortalNonconformanceResponseDTO> getPortalNonconformances(@RequestBody PortalRequestDTO req){
    nonconformancePortalNonconformances() {
        throw 'notimplemented';
        const request = this.dto();
        return this.doPut('url', request);
    }

    //@RequestMapping(value = "/Nonconformances/getAvailableNcTypes", method = RequestMethod.PUT)
    //public @ResponseBody List<NcTypeResponseDTO> getAvailableNcTypes(@RequestBody NcTypeRequestDTO request) {
    getAvailableNcTypes(request) {
        return this.doPut('Nonconformances/getAvailableNcTypes', request);
    }

    // Stop NonconformanceController

    //Start NonconformanceListController

    //@RequestMapping(value = "/getNonconformanceList", method = RequestMethod.PUT)
    //public NonconformanceListResponseDTO getNonconformanceList(@RequestBody NonconformanceListRequestDTO request) {
    nonconformanceListGet() {
        const userData = this.getUser().getUserData();
        const request = new NonconformanceListRequestDto();
        request.businessUnit = userData.businessUnit;
        request.masterBusinessUnit = userData.masterBusinessUnit;
        request.orderNum = userData.orderNum;
        request.operation = userData.operation;
        request.partNum = userData.partNum;
        request.serialsList = userData.serials;
        request.stepOrder = userData.stepOrder;
        request.subStepOrder = userData.subStepOrder;
        request.atRework = userData.atRework;

        // do more error checking
        return this.doPut('getNonconformanceList', request);
    }

    //Stop NonconformanceListController

    // Start NonconformanceTaskController

    //@RequestMapping(value = "/loadNonconformanceTask", method = RequestMethod.PUT)
    //public NonconformanceTaskLoadResponseDTO loadNonconformanceTask(@RequestBody NonconformanceTaskLoadRequestDTO request){
    nonconformanceTaskLoad(nonconformanceTaskLoadRequestDto) {
        return this.doPut('loadNonconformanceTask', nonconformanceTaskLoadRequestDto);
    }

    //@RequestMapping(value = "/saveNonconformanceTask", method = RequestMethod.PUT)
    //public NonconformanceTaskSaveResponseDTO saveNonconformanceTask(@RequestBody NonconformanceTaskSaveRequestDTO request){
    nonconformanceTaskSave(nonconformanceTaskSaveRequestDto, cleanup) {
        if (cleanup) {  //Force the call to be a synchronous call to server to workaround the page closing.  Used on onbeforeUnload event.
            return this.doSyncPut('nonconformanceTaskCleanup', nonconformanceTaskSaveRequestDto);  //cleanup performs save, unlock and logout.
        } else {
            return this.doPut('saveNonconformanceTask', nonconformanceTaskSaveRequestDto);
        }
    }

    nonconformanceCheckTaskIsComplete(ncsn) {
        const params = {
            businessUnit: this.getUser().getUserData()['businessUnit'],
            masterBusinessUnit: this.getUser().getUserData()['masterBusinessUnit'],
            ncsn: ncsn
        };
        return this.doPut('nonconformanceCheckTaskIsComplete', params);
    }

    // Stop NonconformanceTaskController

    // Stop nonconformance
    getAdhocAttachment(attachmentRequest) {
        return this.doPut('getAttachment', attachmentRequest, true);
    }
    saveTestInspect(params) {
        return this.doPut('testInspect/saveTestInspect', params, false);
    }
    saveInspection(saveRequest, hideLoadPanel, sync) {
        if (sync) {   //Force the call to be a synchronous call to server to workaround the page closing.  Used on onbeforeUnload event.
            return this.doSyncPut('IPInspection/cleanup', saveRequest, hideLoadPanel);  //Supress loading panel if just rowsaving. cleanup performs save, unlock and logout.   
        } else {
            return this.doPut('IPInspection/save', saveRequest, hideLoadPanel);  //Supress loading panel if just rowsaving.            
        }
    }
    deleteInspectionRow(saveRequest) {
        return this.doPut('IPInspection/delete', saveRequest);
    }
    setInsertCommonCriteria(qryParms) {
        return this.doPut('IPInspection/insertcommoncriteria', qryParms);
    }
    applyChangesToTcConfiguration(saveRequest, sync) {
        if (sync) {  //Force the call to be a synchronous call to server to workaround the page closing.  Used on onbeforeUnload event.
            return this.doSyncPut('traceableConfiguration/cleanup', saveRequest);  //cleanup performs apply changes, unlock and logout. 
        } else {
            return this.doPut('traceableConfiguration/configurationApplyChanges', saveRequest);
        }
    }
    inspectionUnlock(qryParms) {
        return this.doSyncPut('Inspection/Unlock', qryParms, true);
    }
    getWOStatus(viewAll, repairOrderView) {
        const userData = this.getUser().getUserData();
        const dontPassOpInfo = viewAll || repairOrderView;  //If viewing all operations or in view repair order mode, do not pass operationCode, stepOrder or subStepOrder. 
        const operationCode = dontPassOpInfo ? null : userData.operation;
        const stepOrder = dontPassOpInfo ? null : userData.stepOrder;
        const subStepOrder = dontPassOpInfo ? null : userData.subStepOrder;
        const request = {
            businessUnit: userData.businessUnit,
            masterBusinessUnit: userData.masterBusinessUnit,
            orderNum: userData.orderNum,
            operation: operationCode,
            stepOrder: stepOrder,
            subStepOrder: subStepOrder,
            serials: userData.serials,
            partNum: userData.partNum,
            repairOrderView: repairOrderView
        };
        return this.doPut('getWOStatus', request);
    }
    getWorkOrderHasRepairOrder() {
        const userData = this.getUser().getUserData();
        const request = {
            businessUnit: userData.businessUnit,
            orderNum: userData.orderNum
        };
        return this.doPut('workorder/hasRepairOrder', request);
    }

    getGridLayout(user, gridName) {
        let d = $.Deferred();
        let state = {};
        const params = {
            loginId: user.getLoginId(),
            moduleId: 'WEB',
            screenName: gridName
        }

        this.doPut('getGridLayout', params, true).then(result => {
            var data = result.data;
            if (data && data.ldata) {
                state = JSON.parse(data.ldata);
            }
            d.resolve(state);
        });
        return d.promise();
    }

    setGridLayout(user, gridName, gridSetting) {
        var settings = JSON.stringify(gridSetting);
        const params = {
            loginId: user.getLoginId(),
            moduleId: 'WEB',
            screenName: gridName,
            ldata: settings
        }

        return this.doPut('setGridLayout', params, true).then(result => result.data);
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
    //JPC 3/7/16 ID#31955 
    getStandardDispData(useNcFactoryRelationship, factoryCode) {
        const params = {
            businessUnit: this.getUser().getUserData()['businessUnit'],
            masterBusinessUnit: this.getUser().getUserData()['masterBusinessUnit'],
            useNcFactoryRelationship: useNcFactoryRelationship,
            factoryCode: factoryCode
        };
        return this.doPut('getStandardDisp', params, true);
    }
    //JPC 3/7/16 ID#31955
    getStandardDispMemo(qryParms) {
        return this.doPut('memo', qryParms, true);
    }

    getTestInspectCreateSetup() {
        let user = this.getUser().getUserData();
        let qryParams = {
            workOrder: user.orderNum,
            operationCode: user.operation,
            businessUnit: user.businessUnit,
            masterBusinessUnit: user.masterBusinessUnit,
            stepOrder: user.stepOrder,
            subStepOrder: user.subStepOrder,
            loginId: user.loginId
        };
        return this.doPut('testInspect/getSetup', qryParams);
    }

    //mwi 6/6/2016 #31965 - returns a list of open Nonconformances linked to the inspection
    getOpenNcData(orderNum, serialNumber, businessUnit) {
        const request = new NonconformanceListRequestDto();
        request.orderNum = orderNum;
        request.serialNumber = serialNumber;
        request.businessUnit = businessUnit;
        request.masterBusinessUnit = this.getUser().getUserData()['masterBusinessUnit'];

        return this.doPut('getOpenNcData', request, true);
    }

    //mwi 6/6/2016 #31965
    reverseNonconformance(ncNumber, businessUnit, loginId) {
        const params = {
            ncnumber: ncNumber,
            businessUnit: businessUnit,
            loginId: loginId
        };
        return this.doPut('reverseNonconformance', params, true);
    }

    //mwi 6/6/2016 #31965    
    appendToNonconformance(ncNumber, businessUnit, loginId, ipsn, defects, traceableElements, operationCode, stepOrder, stepOrderSub) {
        const params = {
            ncnumber: ncNumber,
            businessUnit: businessUnit,
            loginId: loginId,
            modLinkSn: ipsn,
            defects: defects,
            traceableElements: traceableElements,
            operationCode: operationCode,
            stepOrder: stepOrder,
            stepOrderSub: stepOrderSub
        };
        return this.doPut('appendToNonconformance', params, true);
    }
    validateToolNumber(toolNum, skillsToEmpList, gageValidate) {
        const params = {
            toolNum: toolNum,
            skillsToEmpList: skillsToEmpList,
            gageValidate: gageValidate,
            businessUnit: this.getUser().getUserData()['businessUnit'],
            masterBusinessUnit: this.getUser().getUserData()['masterBusinessUnit']
        };
        return this.doPut('tools/validateToolNumberEntered', params, false);
    }
    validateTestInspect(params) {
        return this.doPut('testInspectValidate/validateTestInspect', params, false);
    }
    ipSaveTool(params) {
        return this.doPut('IPInspection/saveTool', params, true);
    }
    ipDeleteTool(params) {
        return this.doPut('IPInspection/deleteTool', params, true);
    }
    getSerialReworkOrScrap(params) {
        return this.doPut('testInspect/serialRework', params, false);
    }
    getSerialRework(params) {
        return this.doPut('testInspect/serialRework', params, false);
    }
    getSerialScrap(params) {
        return this.getSerialRework(params);
    }
    getComponentRefDesFromBOM(params) {
        return this.doPut('testInspect/getComponentRefDesFromBOM', params, false);
    }
    getComponentPartFromBOM(params) {
        return this.doPut('testInspect/getComponentPartFromBOM', params, false);
    }

    writeFAIRecord(params) {
        return this.doPut('IPInspection/writeFAIRecord', params, false);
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
