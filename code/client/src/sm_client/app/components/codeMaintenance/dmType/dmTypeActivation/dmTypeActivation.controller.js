// LINT_TAG 639F6A2EDA56EB8D46E356909BFE40D5F5CC3F303C3CF1FF241460C4B36B1481
'use strict';
import $log from 'hlog';
import dmTypeController from '../../dmType.controller';

class dmTypeActivationController extends dmTypeController {
    constructor(dmTypeActivationService, dataService, $state, dmtypepdomain, $stateParams, $q, $scope, $timeout){
        super('dmTypeActivation', dataService, dmtypepdomain, dmTypeActivationService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = dmtypepdomain;
        this.dmTypeActivationService = dmTypeActivationService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.prcOptions = ['P','R','C'];
        this.nmpOptions = ['N','M','P'];
        this.findFormField = "";
        this.manageScreenAccess();
        this.$stateParams = $stateParams;
        this.warningOkAction = () => { angular.element('#generalActivationWarningMess').modal('hide'); };

        let self = this;
        
        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.manageScreenAccess();
        } );

        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.manageScreenAccess();
        } );

        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            self.manageScreenAccess();
        } );
        //this.setDefaults();
        this.loadData();
        if(this.$stateParams.focus) {
            $('#' + this.$stateParams.focus).focus();
        }
    }

    loadData(){
        if(this.domain.dmtype){
            this.revDate = this.dateToFrmtDate(this.domain.dmtype.revDate);
        }
    }

    manageScreenAccess(){
        this.screenIsViewOnly= false;
        if(this.isDMtypeModuleViewOnly()){
            this.screenIsViewOnly = true;
        }
    }

    typeSrClassEdit(val){
        this.domain.setEditedDMtype('typeSrClass', val);
        if(val != 'P'){
            this.domain.setDMtypeAndEditedType('appliesToIp', 'F');
        }
        if(val != 'R'){
            this.domain.setDMtypeAndEditedType('appliesToRi', 'F');
        }
    }
    activateSprEdit(val){
        this.domain.setEditedDMtype('activateSpr', val);
        if(val == 'F'){
            this.domain.setDMtypeAndEditedType('dfltSupvr','');
            this.domain.setDMtypeAndEditedType('dfltSupvrCc','');
            this.domain.setDMtypeAndEditedType('autoAssignAuthorSpr','F');
            this.domain.setDMtypeAndEditedType('autoAssignBuyerSpr','F');
            this.domain.setDMtypeAndEditedType('autoAssignPlannerSpr','F');
            //Update code usage tab
            this.domain.dmtype.fillDefSpr = 'F';
            this.domain.dmtype.fillDefLocSpr = 'F';
            this.domain.dmtype.fillDisSpr = 'F';
            this.domain.dmtype.fillCcSpr = 'F';
            this.domain.dmtype.fillPcSpr = 'F';
        }
    }
    activateNcaEdit(val){
        this.domain.setEditedDMtype('activateNca',val);
        if(val == 'F'){
            this.domain.setDMtypeAndEditedType('moveCcaToCls', 'F');
            //variables outside controller
            this.domain.setDMtypeAndEditedType('dfltGrpWca','');
            this.domain.setDMtypeAndEditedType('dfltGrpWcaCc','');
            this.domain.setDMtypeAndEditedType('autoAssignAuthorWca','F');
            this.domain.setDMtypeAndEditedType('autoAssignBuyerWca','F');
            this.domain.setDMtypeAndEditedType('autoAssignPlannerWca','F');
            //Update code usage tab
            this.domain.dmtype.fillCcWca = 'F';
            this.domain.dmtype.fillCaWca = 'F';
        }
    }
    activatePreEdit(val){
        this.domain.setEditedDMtype('activatePre', val);
        if(val == 'F'){
            this.domain.setDMtypeAndEditedType('dfltApprGrpWpd','');
            this.domain.setDMtypeAndEditedType('dfltApprGrpWpdCc','');
            this.domain.setDMtypeAndEditedType('autoAssignAuthorWpd','F');
            this.domain.setDMtypeAndEditedType('autoAssignBuyerWpd','F');
            this.domain.setDMtypeAndEditedType('autoAssignPlannerWpd','F');
            //Update code usage tab
            this.domain.dmtype.fillDefWpd = 'F';
            this.domain.dmtype.fillDefLocWpd = 'F';
            this.domain.dmtype.fillDisWpd = 'F';
            this.domain.dmtype.fillCcWpd = 'F';
            this.domain.dmtype.fillPcWpd = 'F';
        }
    }
    activateDisEdit(val){
        this.domain.setEditedDMtype('activateDis', val);
        if(val == 'T'){
            this.domain.setDMtypeAndEditedType('allowConfigUpdateNew', 'F');
        }
        if(val == 'F'){
            this.domain.setDMtypeAndEditedType('dfltApprGrpWd','');
            this.domain.setDMtypeAndEditedType('dfltApprGrpWdCc','');
            this.domain.setDMtypeAndEditedType('autoAssignAuthorWd','F');
            this.domain.setDMtypeAndEditedType('autoAssignBuyerWd','F');
            this.domain.setDMtypeAndEditedType('autoAssignPlannerWd','F');
            this.domain.setDMtypeAndEditedType('allowConfigUpdateWd','F');
            //Update code usage tab
            this.domain.dmtype.fillCcWd = 'F';
            this.domain.dmtype.fillDisWd = 'F';
        }
        
    }
    activateAppEdit(val){
        this.domain.setEditedDMtype('activateApp', val);
        if(val == 'F'){
            this.domain.setDMtypeAndEditedType('autoAssignAuthorWa','F');
            this.domain.setDMtypeAndEditedType('autoAssignBuyerWa','F');
            this.domain.setDMtypeAndEditedType('autoAssignPlannerWa','F');
        }
    }
    
    
    activateClsEdit(val){
        this.domain.setEditedDMtype('activateCls', this.domain.dmtype.activateCls);
        if(val == 'F'){
            this.domain.setDMtypeAndEditedType('dfltApprGrpWcl','');
            this.domain.setDMtypeAndEditedType('dfltApprGrpWclCc','');
            this.domain.setDMtypeAndEditedType('autoAssignAuthorWcl','F');
            this.domain.setDMtypeAndEditedType('autoAssignBuyerWcl','F');
            this.domain.setDMtypeAndEditedType('autoAssignPlannerWcl','F');
            this.domain.setDMtypeAndEditedType('autoAssignTaskplanWcl','F');

            this.domain.setDMtypeAndEditedType('allowConfigUpdateWcl', 'F');

            //continuing logic for autoAssignTaskplanWcl value change
            this.domain.autoAssignTaskplanWclEdit();
        }
    }
    

    allowMultipleWorkOrdersEdit(val){
        this.domain.setEditedDMtype('allowMultipleWorkOrders', val);//needed to set message
        if(val == 'T'){ //set receiver checkboxes to false
            this.domain.setDMtypeAndEditedType('allowMultipleReceivers', 'F');
            this.domain.setDMtypeAndEditedType('adjustNcQtyToRiQty', 'F');
            this.domain.setDMtypeAndEditedType('autoAllocateRiSnTrace', 'F');
        }else{ //set work order checkboxes to 'F'
            this.domain.setDMtypeAndEditedType('adjustNcQtyToWoQty', 'F');
            this.domain.setDMtypeAndEditedType('autoAllocateWoSn', 'F');
        }
    }

    allowMultipleReceiversEdit(val){
        this.domain.setEditedDMtype('allowMultipleReceivers', val);
        if(val == 'T'){ //set work order checkboxes to 'F'
            this.domain.setDMtypeAndEditedType('allowMultipleWorkOrders', 'F');
            this.domain.setDMtypeAndEditedType('adjustNcQtyToWoQty', 'F');
            this.domain.setDMtypeAndEditedType('autoAllocateWoSn', 'F');
        }else{ //set receiver checkboxes to 'F'
            this.domain.setDMtypeAndEditedType('adjustNcQtyToRiQty', 'F');
            this.domain.setDMtypeAndEditedType('autoAllocateRiSnTrace', 'F');
        }
    }
    
    enableApprovalRelationEdit(val){
        if(val == 'T'){
            angular.element('#activateApprovalRelationCheckedModal').modal('show');
        }else if(val == 'F'){
            angular.element('#activateApprovalRelationUncheckedModal').modal('show');
        }
    }

    activateApprovalRelationCheckedModalClickCancel(){
        this.domain.setDMtypeAndEditedType('enableApprovalRelation', 'F');
    }

    activateApprovalRelationUncheckedModalClickCancel(){
        this.domain.setDMtypeAndEditedType('enableApprovalRelation', 'T');
    }

    applyTaskPlanToEntireNcEdit(val){
        this.domain.setEditedDMtype('applyTaskPlanToEntireNc', val);
        if(val == 'T'){
            this.domain.setDMtypeAndEditedType('consolidateTaskPlan', 'F');
        }
    }

    consolidateTaskPlanEdit(val){
        this.domain.setEditedDMtype('consolidateTaskPlan', val);
        if(val == 'T'){
            this.domain.setDMtypeAndEditedType('applyTaskPlanToEntireNc', 'F');
        }
    }

    dmtypeBlur () {
        for(let row of this.domain.dmtypeListGridData) {
            if(row.typeCode === this.domain.dmtype.typeCode) {
                this.warningMessage = this.vari[0].NC_TYPE_EXIST;
                this.warningOkAction = () => {
                    angular.element('#generalActivationWarningMess').modal('hide');
                    setTimeout(() => { $('#dmtypeFld').focus(); }, 500);
                };
                angular.element('#generalActivationWarningMess').modal('show');
            }
        }
    }

    preventWarningMessageClickOk () {
        let action = this.warningOkAction;
        this.warningOkAction = () => { angular.element('#generalActivationWarningMess').modal('hide'); };
        action();
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if ( this.domain.saveDataDisable == false && this.checkGoingIsTotallyNewState()) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#generalActivationWarningMess' ).modal( 'show' );
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }
    
}

export default dmTypeActivationController;