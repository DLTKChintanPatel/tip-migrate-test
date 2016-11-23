'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class NonConformanceController extends ComponentController {
    constructor(name, dataService, $state, $q, $scope) {
        super(name, dataService, $state, $q, $scope);

        $log.info('NonConformanceController Constructor for[', name, ']');
        $('#nonconformance').addClass('active');
        $('#woList,#woStatus,#tc,#ipInspection').removeClass('active');
        this.navigateToClosure = (nonconformanceListDto, taskPlanComplete, closureComments, originalClosureComments) => {
            $log.info('navigateToClosure: ', [nonconformanceListDto, taskPlanComplete, closureComments, originalClosureComments]);
            this.$state.go('app.nonconformance.ncclosure', { 
                nonconformanceListDto: nonconformanceListDto, 
                taskPlanComplete: taskPlanComplete, 
                closureComments: closureComments, 
                originalClosureComments: originalClosureComments });
        };
        this.navigateToCreate = (ncCreateObj, nonconformanceListDto, ncSerial, ipStateData) => {
            var params = { ncCreateObj: ncCreateObj, nonconformanceListDto: nonconformanceListDto, ncSerial: ncSerial, ipStateData: ipStateData };
            $log.info('navigateToCreate', [ncCreateObj, nonconformanceListDto, ncSerial, ipStateData]);
            this.$state.go('app.nonconformance.nccreate', params);
        };
        this.navigateToHeader = (nonconformCloseResponseDto, ncCreateObj) => {
            $log.info('navigateToHeader', nonconformCloseResponseDto);
            this.$state.go('app.nonconformance.ncheader', { nonconformCloseResponseDto: nonconformCloseResponseDto, ncCreateObj: ncCreateObj });
        };
        this.navigateToList = (data) => {
            $log.info('navigateToList', data);
            this.$state.go('app.nonconformance.nclist', { data: data });
        };
        this.navigateBackToIP = (data) => {
            $log.info('navigateBackToIP', data);
            if (angular.isDefined(data.allCriteriaUsed) && data.allCriteriaUsed === true){
                this.$state.go('app.ipinspection.ipinspectiondetail', { data: data.ipDetailEntryStateParameters });                
            } else {
                this.$state.go('app.ipinspection.ipnccriteriaselect', { data: data });                
            }
        };
        this.navigateBacktoWOStatus = () => {  //JPC 3/10/16 ID#31994 
            $log.info('navigateBackToWOStatus');
            this.$state.go('app.wostatus');            
        }
        this.navigateToReassign = (data) => {
            $log.info('navigateToReassign', data);
            this.$state.go('app.nonconformance.ncreassign', { data: data });
        };
        this.navigateToSecurityGroupLoginId = (data) => {
            $log.info('navigateToSecurityGroupLoginId', data);
            this.$state.go('app.nonconformance.ncsecuritygrouploginid', { data: data });
        };
        this.navigateToSerialNumberList = (serialNumbers, ncStatus, ncCreateObj) => {
            $log.info('navigateToSerialNumberList', [serialNumbers, ncStatus, ncCreateObj]);
            //if (!serialNumbers || !ncStatus || !ncCreateObj)debugger;
            this.$state.go('app.nonconformance.ncserialnumberlist', { serialNumbers: serialNumbers, ncStatus: ncStatus, ncCreateObj: ncCreateObj });
        };
        this.navigateToSerialNumbersAllocateCreate = (data) => {
            $log.info('navigateToSerialNumbersAllocateCreate', data);
            this.$state.go('app.nonconformance.ncserialnumbersallocatecreate', { data: data });
        };
        this.navigateToSerialNumbersAssign = (data) => {
            $log.info('navigateToSerialNumbersAssign', data);
            this.$state.go('app.nonconformance.ncserialnumbersassign', { data: data });
        };
        this.navigateToTaskPlan = (nonconformCloseResponseDto, nonconformanceListDto, isViewOnly, closureComments, originalClosureComments, ncLetter) => {
            var param = { 
                nonconformCloseResponseDto: nonconformCloseResponseDto, 
                nonconformanceListDto: nonconformanceListDto, 
                isViewOnly: isViewOnly,
                closureComments: closureComments, 
                originalClosureComments: originalClosureComments,
                ncLetter: ncLetter
            };
            
            $log.info('navigateToTaskPlan', param);
            this.$state.go('app.nonconformance.nctaskplan', param);
        };
        this.navigateToQtySelect = (nonconformanceListDto, ipStateData) => {
            $log.info('navigateToQtySelect', [nonconformanceListDto, ipStateData]);
            this.$state.go('app.nonconformance.ncqtyselect', { nonconformanceListDto: nonconformanceListDto, ipStateData: ipStateData });
        };
        this.navigateToDispositionManager = (nonconformanceListDto, ncData, linkFromIP, linkFromWO, linkFromNCList, ipStateData) => {
            var param = { 
                nonconformanceListDto: nonconformanceListDto, 
                ncData: ncData,
                linkFromIP: linkFromIP, 
                linkFromWO: linkFromWO,
                linkFromNCList: linkFromNCList,
                ipStateData: ipStateData
            };
            $log.info('navigateToDispositionManager', [nonconformanceListDto, ncData, linkFromIP, linkFromWO, linkFromNCList, ipStateData]);
            this.$state.go('app.nonconformance.ncdispositionmanager', param);
        };
    }
    
    //mwi 6/6/2016
    updateNC(defects, traceableElements, nonconformanceListDto, ncStatus, ncNumber, businessUnit, ipsn, entryStateParams){
        if(ncStatus == "NEW"){
            //mwi 6/6/2016 #31965 - if we are updating a status NEW NC, there is no need to reverse, just add the new defects and serials and open the NC Create screen
            this.dataService.appendToNonconformance(ncNumber, businessUnit, ipsn, defects, traceableElements).then(response =>{
                if(response){
                    this.navigateToCreate(null, nonconformanceListDto, null, entryStateParams); 
                }
            })
        } else{
            //mwi 6/6/2016 #31965 - if we are updating a non-NEW NC, we need to reverse the NC to status NEW, then add the new defects and serial, then opent the NC Create screen
            this.dataService.reverseNonconformance(ncNumber, businessUnit).then(response =>{
                if(response){
                     this.dataService.appendToNonconformance(ncNumber, businessUnit, ipsn, defects, traceableElements).then(response =>{
                         this.navigateToCreate(null, nonconformanceListDto, null, entryStateParams);    
                     })
                }
            })
        }    
    }
}

export default NonConformanceController;
