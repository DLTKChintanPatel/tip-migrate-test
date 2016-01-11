'use strict';
import $log from 'hlog';

const HTTP = new WeakMap();
const Q = new WeakMap();
const USER = new WeakMap();
import MemoRequestDto from './dataTransferObject/memoRequestDto'

class DataService{
    constructor ($q, $http, restService) {
        this.API_BASE_URL = restService.getUrl();
        Q.set(this,$q);

        HTTP.set(this,$http);
    }



    /* FOR DUMMY */
    getHttp(){
        return HTTP.get(this);
    }

    setUser(user){
        USER.set(this,user);
    }

    getUser(){
        return USER.get(this);
    }

    doPut(api, queryData){
        let url = this.API_BASE_URL + api;
        let queryJson = angular.toJson(queryData);

        $log.info('DataService::doPut to: ', url);
        $log.info('DataService::doPut parms: ', queryData);

        return HTTP.get(this).put(url, queryJson);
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


    nonconformanceGetRequestDTO() {
        var obj = {}

        //obj.attachmentGrp = null;


        obj.activateSupplierBySiteCode = null;  // boolean activateSupplierBySiteCode
        obj.allowDenyMap = null;                // Map allowDenyMap
        obj.businessUnit = null;                // String businessUnit
        obj.businessUnitObj = null;             // BusinessUnitDTO businessUnitObj
        obj.consolidatedSecurityGroup = null;   // AcSecurityGroup consolidatedSecurityGroup
        obj.firstName = null;                   // String firstName
        obj.isAuthenticated = null;             // boolean isAuthenticated
        obj.lastName = null;                    // String lastName
        obj.loginId = null;                     // String loginId
        obj.masterBusinessUnit = null;          // String masterBusinessUnit
        obj.menuAccessMap = null;               // Map menuAccessMap
        obj.message = null;                     // String message
        obj.moduleType = null;                  // String moduleType
        obj.mtsn = null;                        // long mtsn
        obj.restrictCustomer = null;            // String restrictCustomer
        obj.restrictSupplier = null;            // String restrictSupplier
        obj.restrictSupplierSite = null;        // String restrictSupplierSite
        obj.rStatus = null;                     // String rStatus
        obj.securityGroupMap = null;            // Map securityGroupMap //deprecated
        obj.securityGroups = null;              // List securityGroups
        obj.setupObj = null;                    // GSetup setupObj

        return obj;
    }

    //    @RequestMapping(value = "/memo", method = RequestMethod.PUT)
    //public @ResponseBody MemoResponseDTO receivingCorrectiveAction(@RequestBody MemoRequestDTO req) {
    getMemo(memoRequestDto){
        return this.doPut('memo', memoRequestDto);
    }

    getNonConformanceReassignPersonOrApprovalGroup(queryData){
        return this.doPut('findPersonOrApprGrp', queryData);
    }

    getIpInspectionListing () {
        return this.doPut('IPInspectionListing',this.getUser().getUserData());
    }

    getTcListing () {
        return this.doPut('getTraceableConfigurationList',this.getUser().getUserData());
    }

    getIpInspectionDetails (qryParms) {
        return this.doPut('IPInspection',qryParms);
    }

    getTcSetup (qryParms) {
        return this.doPut('traceableConfiguration/setup',qryParms);
    }
    getTcDetail (qryParms) {
        return this.doPut('traceableConfiguration/get',qryParms);
    }
    getDrillUpDetails (qryParms) {
        return this.doPut('traceableConfiguration/drillUp',qryParms);
    }

    getTcDetailDropdowns (qryParms) {
        return this.doPut('traceableConfiguration/getPickListValues',qryParms);
    }

    getIpInspectionDetailsMemo(qryParms){
        return this.doPut('IPInspection/memotext',qryParms);
    }

    checkTcLlDups(qryParms){
        return this.doPut('traceableConfiguration/checkDupSNPNinLL',qryParms);
    }

    getIpStandardRemarkData(){
        let params = {
            businessUnit : this.getUser().getUserData()['businessUnit'],
            masterBusinessUnit: this.getUser().getUserData()['masterBusinessUnit']
        }

        return this.doPut('getStandardRemarks',params);
    }

    getIpStandardRemarkMemo(qryParms){
        qryParms['businessUnit']=this.getUser().getUserData()['businessUnit'];

        return this.doPut('memo',qryParms);
    }

    login(loginId, businessUnit){
        return this.doPut('iframe/login',{"loginId": loginId, "businessUnit": businessUnit});
    }

    // Start NonconformanceClosureController

    //@RequestMapping(value = "/getNonconformanceClosureInfo", method = RequestMethod.PUT)
    //public NonconformCloseResponseDTO getNonconformanceClosureInfo(@RequestBody NonconformCloseRequestDTO request){
    nonconformanceClosureGet(nonconformCloseRequestDto) {
        if (nonconformCloseRequestDto.businessUnit
            && nonconformCloseRequestDto.loginId
            && nonconformCloseRequestDto.masterBusinessUnit
            && nonconformCloseRequestDto.ncNumber
            && nonconformCloseRequestDto.securityGroups) {
            return this.doPut('getNonconformanceClosureInfo', nonconformCloseRequestDto);
        }else {
            $log.error("missing parameter in getNonconformanceClosureInfo", nonconformCloseRequestDto);
            throw "missing parameter in getNonconformanceClosureInfo";
        }
    }

    //@RequestMapping(value = "/nonconformanceClosureSave", method = RequestMethod.PUT)
    //public NonconformCloseSaveResponseDTO nonconformanceClosureSave(@RequestBody NonconformCloseSaveRequestDTO request){
    nonconformanceClosureSave() {
        var request = nonconformCloseSaveRequestDTO();

        return this.doPut('processToClose', request);
    }

    //@RequestMapping(value = "/processToClose", method = RequestMethod.PUT)
    //public NonconformProcessToCloseResponseDTO processToClose(@RequestBody NonconformProcessToCloseRequestDTO request){
    NonconformanceClosureProcessToClose(nonconformanceDTO) {
        var request = this.nonconformProcessToCloseRequestDTO();

        return this.doPut('processToClose', request);
    }

    // Stop NonconformanceClosureController

    // Start NonconformanceController
    //@RequestMapping(value = "/Nonconformances/CreateFromLinked", method = RequestMethod.PUT)
    //public @ResponseBody NonconformanceDTO createNonconformanceFromLinked(@RequestBody NonconformanceLinkedCreateRequestDTO aRequest) {
    nonconformanceCreateFromLinked() {
        throw "notimplemented";
        var request = this.dto();

        return this.doPut('url', request);
    }

    //@RequestMapping(value = "/Nonconformances/Create", method = RequestMethod.PUT)
    //public @ResponseBody NonconformanceDTO createNonconformance(@RequestBody NonconformanceDTO aRequest) {
    nonconformanceCreate() {
        throw "notimplemented";
        var request = this.dto();

        return this.doPut('url', request);
    }

    //@RequestMapping(value = "/Nonconformances/Update", method = RequestMethod.PUT)
    //public @ResponseBody NonconformanceDTO updateNonconformance(@RequestBody NonconformanceDTO aRequest) {
    nonconformanceUpdate() {
        throw "notimplemented";
        var request = this.dto();

        return this.doPut('url', request);
    }

    //@RequestMapping(value = "/Nonconformances/Get", method = RequestMethod.PUT)
    //public @ResponseBody NonconformanceDTO getNonconformance(@RequestBody NonconformanceGetRequestDTO aRequest) {
    nonconformanceGet() {
        throw "notimplemented";
        var request = this.nonconformanceGetRequestDTO();

        return this.doPut('Nonconformances/Get', request);
    }

    //@RequestMapping(value = "/Nonconformances/Lock", method = RequestMethod.PUT)
    //public @ResponseBody RecordLockingResponseDTO lockNonconformance(@RequestBody NonconformanceGetRequestDTO aRequest) {
    nonconformanceLock(attachmentGrp, businessUnit, loginId, message, ncsn, ncnumber) {
        var request = this.nonconformanceGetRequestDTO();

        request.attachmentGrp = attachmentGrp;
        request.businessUnit = businessUnit;
        request.loginId = loginId;
        request.message = message;
        request.ncsn = ncsn;
        request.ncnumber = ncnumber;

        return this.doPut('Nonconformances/Lock', request);
    }

    //@RequestMapping(value = "/Nonconformances/Unlock", method = RequestMethod.PUT)
    //public @ResponseBody RecordLockingResponseDTO unlockNonconformance(@RequestBody NonconformanceGetRequestDTO aRequest) {
    nonconformanceUnlock(attachmentGrp, businessUnit, loginId, message, ncsn, ncnumber) {
        var request = this.nonconformanceGetRequestDTO();

        request.attachmentGrp = attachmentGrp;
        request.businessUnit = businessUnit;
        request.loginId = loginId;
        request.message = message;
        request.ncsn = ncsn;
        request.ncnumber = ncnumber;

        return this.doPut('Nonconformances/Unlock', request);
    }


    //@RequestMapping(value = "/Nonconformances/ProcessToNextStatus", method = RequestMethod.PUT)
    //public @ResponseBody NonconformanceDTO processToNextStatus(@RequestBody NonconformanceDTO aRequest) {
    nonconformanceProcessToNextStatus() {
        throw "notimplemented";
        var request = this.dto();

        return this.doPut('Nonconformances/ProcessToNextStatus', request);
    }

    //@RequestMapping(value = "/Nonconformances/getNcType", method = RequestMethod.PUT)
    //public @ResponseBody NcType getNcType(@RequestBody NcTypeRequestDTO aRequest) {
    nonconformanceGetNcType() {
        throw "notimplemented";
        var request = this.dto();

        return this.doPut('url', request);
    }

    //@RequestMapping(value = "/Nonconformances/DefectCodes", method = RequestMethod.PUT)
    //public @ResponseBody List<DefectCodeResponseDTO> getDefectCodes(@RequestBody SimpleCodeRequestDTO aRequest) {
    nonconformanceDefectCodes() {
        throw "notimplemented";
        var request = this.dto();

        return this.doPut('url', request);
    }

    //@RequestMapping(value = "/Nonconformances/DefectLocations", method = RequestMethod.PUT)
    //public @ResponseBody List<DefectLocationResponseDTO> getDefectLocations(@RequestBody SimpleCodeRequestDTO aRequest) {
    nonconformanceDefectLocations() {
        throw "notimplemented";
        var request = this.dto();

        return this.doPut('url', request);
    }

    //@RequestMapping(value = "/PortalNonconformances", method = RequestMethod.PUT)
    //public @ResponseBody List<PortalNonconformanceResponseDTO> getPortalNonconformances(@RequestBody PortalRequestDTO req){
    nonconformancePortalNonconformances() {
        throw "notimplemented";
        var request = this.dto();

        return this.doPut('url', request);
    }

    // Stop NonconformanceController

    //Start NonconformanceListController

    //@RequestMapping(value = "/getNonconformanceList", method = RequestMethod.PUT)
    //public NonconformanceListResponseDTO getNonconformanceList(@RequestBody NonconformanceListRequestDTO request) {
    nonconformanceListGet() {
        var userData = this.getUser().getUserData();
        var request = this.nonconformanceListRequestDTO();

        request.businessUnit = userData.businessUnit;
        request.businessUnit = userData.businessUnit;
        request.masterBusinessUnit = userData.masterBusinessUnit;
        request.orderNum = userData.orderNum;
        request.operation = userData.operation;
        request.partNum = userData.partNum;
        request.serialsList = userData.serials;
        request.stepOrder = userData.stepOrder;
        request.subStepOrder = userData.subStepOrder;

        // do more error checking
        return this.doPut('getNonconformanceList', request);
    }

    //Stop NonconformanceListController

    // Start NonconformanceTaskController
    //@RequestMapping(value = "/loadNonconformanceTask", method = RequestMethod.PUT)
    //public NonconformanceTaskLoadResponseDTO loadNonconformanceTask(@RequestBody NonconformanceTaskLoadRequestDTO request){
    nonconformanceTaskLoad() {
        throw "notimplemented";
        var request = this.dto();

        return this.doPut('url', request);
    }

    //@RequestMapping(value = "/saveNonconformanceTask", method = RequestMethod.PUT)
    //public NonconformanceTaskSaveResponseDTO saveNonconformanceTask(@RequestBody NonconformanceTaskSaveRequestDTO request){
    nonconformanceTaskSave() {
        throw "notimplemented";
        var request = this.dto();

        return this.doPut('url', request);
    }

    // Stop NonconformanceTaskController

    // Start nonconformance DTOs
    nonconformanceDTO() {
        var obj = {}

        obj.businessUnit = null;
        obj.customerNumber = null;
        obj.loginId = null;
        obj.lotControlled = null;
        obj.message = null;
        obj.modLinkFrom = null;
        obj.modLinkSn = null;
        obj.ncBuyer = null;
        obj.ncCommodity = null;
        obj.ncContract = null;
        obj.ncDrawNum = null;
        obj.ncDrawRev = null;
        obj.ncFactoryCode = null;
        obj.ncline = [];    //private List<NcLineDTO> ncline;
        obj.ncLocation = null;
        obj.ncLotQty = null;
        obj.ncnumber = null;
        obj.ncPartCriticality = null;
        obj.ncPn = null;
        obj.ncPnCost = null;
        obj.ncPnRev = null;
        obj.ncPriority = null;
        obj.ncProgramcode = null;
        obj.ncProject = null;
        obj.ncPwadminObject = null; //private NcPwadmin ncPwadminObject;
        obj.ncQtyInsp = null;
        obj.ncQtyNc = null;
        obj.ncsn = null;
        obj.ncStatus = null;
        obj.ncSummary = null;
        obj.ncSupPn = null;
        obj.ncType = null;
        obj.ncTypeObject = null;    //private NcType ncTypeObject;
        obj.ncTypeRev = null;
        obj.ncWhoResp = null;
        obj.operationCode = null;
        obj.revision = null;
        obj.seralized = null;
        obj.serialCreate = [];  //private List<NcSerialCreateDTO> serialCreate;
        obj.serialMaster = [];  //private List<TraceableElementDTO> serialMaster;
        obj.stepOrder = null;
        obj.stepOrderSub = null;
        obj.whoModified = null;
        obj.workCenter = null;
        obj.workOrder = null;


        return obj;
    }

    nonconformanceGetRequestDTO() {
        var obj = {}

        obj.attachmentGrp = null;
        obj.businessUnit = null;
        obj.loginId = null;
        obj.message = null;
        obj.ncsn = null;
        obj.ncnumber = null;

        return obj;
    }

    nonconformanceListRequestDTO() {
        var obj = {}
        obj.businessUnit = null;
        obj.masterBusinessUnit = null;
        obj.orderNum = null;
        obj.operation = null;
        obj.stepOrder = null;
        obj.subStepOrder = null;
        obj.partNum = null;
        obj.serialsList = [];
        return obj;
    }

    nonconformCloseRequestDTO() {
        var obj = {}
        obj.businessUnit = null;
        obj.loginId = null;
        obj.masterBusinessUnit = null;
        obj.ncNumber = null;
        obj.ncsn = null;
        obj.securityGroups = [];
        return obj;
    }

    nonconformCloseSaveRequestDTO() {
        var obj = {}
        obj.attachmentGrp = null;
        obj.businessUnit = null;
        obj.closureText = null;
        obj.isTextRevised = null;
        obj.loginId = null;
        obj.message = null;
        obj.ncLineClsPk = null;
        obj.ncsn = null;
        return obj;
    }

    nonconformProcessToCloseRequestDTO() {
        var obj = {}
        obj.attachmentGrp = null;
        obj.businessUnit = null;
        obj.closeMtsn = null;
        obj.closureText = null;
        obj.isTextRevised = null;
        obj.loginId = null;
        obj.masterBusinessUnit = null;
        obj.message = null;
        obj.ncInspector = null;
        obj.ncLineClsPk = null;
        obj.ncsn = null;
        obj.ncStatus = null;
        obj.ncWhoResp = null;
        obj.notifyAuthorWhenCls = null;
        obj.revision = null;
        return obj;
    }

    // Stop nonconformance

    getAdhocAttachment(attachmentRequest) {
        return this.doPut('getAttachment', attachmentRequest);
    }

    saveInspection(saveRequest) {
        return this.doPut('IPInspection/save', saveRequest);
    }
    applyChangesToTcConfiguration (saveRequest) {
        return this.doPut('traceableConfiguration/configurationApplyChanges', saveRequest);
    }


    static factory($q, $http, restService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new DataService($q, $http, restService);
    }
}

DataService.factory.$inject = ['$q', '$http', 'restService'];
export default DataService;
