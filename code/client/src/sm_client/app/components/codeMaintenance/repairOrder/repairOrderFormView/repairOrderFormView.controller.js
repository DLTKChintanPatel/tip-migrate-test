// LINT_TAG BA179EE99178C419CE1F46F9B479907E152A311A7F885EC85287F6DCCB14D0C6
'use strict';
import RepairOrderController from '../repairOrder.controller'

class RepairOrderFormViewController extends RepairOrderController {
    constructor(repairOrderFormViewService, dataService, $state, repairorderdomain, $stateParams, $q, $scope, $location, $timeout, repairorderservice) {
        super(repairOrderFormViewService, dataService, $state, repairorderdomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.repairOrderFormViewService = repairOrderFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.repairOrderService = repairorderservice;
        this.domain = repairorderdomain;

        this.record = {};
        if(this.domain.currentSelectedRecord && this.domain.recordEdited == false){
           this.setRecord();
        }

        if(this.domain.recordEdited){
            this.record = {
                businessUnit: this.userData.businessUnit,
                appliesToFracas: "F",
                useAutogenTraceInRi: "F",
                useProgramMrbAppr: "F",
            }
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.setRecord();
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            if(self.record.repairNumber && self.record.repairNumber != ""){
                if(self.record.partNumber && self.record.partNumber != ""){
                    if(self.record.quantity && self.record.quantity != ""){
                        self.saveData(self.record);
                    } else {
                        self.scope.$emit("SET_WARNING_MESS",self.vari[0].ENTER_QUANTITY);
                        angular.element('#warningMess').modal('show');
                    }
                } else {
                    self.scope.$emit("SET_WARNING_MESS",self.vari[0].ENTER_PART_NUMBER);
                    angular.element('#warningMess').modal('show');
                }
                
            }else{
                self.scope.$emit("SET_WARNING_MESS",self.vari[0].ENTER_PROGRAM_CODE);
                angular.element('#warningMess').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'CREATE_DATA', function ( ) {
            self.record = [];
            self.record = {
                businessUnit: self.userData.businessUnit,
            }
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        
        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.scope.$emit("SET_WARNING_MESS",self.vari[0].SAVE_DATA_WARNING);
                angular.element('#warningMess').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
    }  

    setRecord(){
        let tempRecord = angular.copy(this.domain.currentSelectedRecord);
        tempRecord.dateClosed = this.frmtDateToDate(tempRecord.dateClosed);
        tempRecord.resolveByDate = this.frmtDateToDate(tempRecord.resolveByDate);
        tempRecord.promiseDate = this.frmtDateToDate(tempRecord.promiseDate);
        this.record = tempRecord;
    }

    checkClose(){
        let params = {
            repairNumber: this.record.repairNumber,
            businessUnit: this.record.businessUnit
        }
        this.dataService.checkRepairOrderClose( params )
            .then( data => {            
                if ( data.data.message ) {
                    this.segmentScope.$emit("SET_WARNING_MESS",data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    let newWarning = data.data.results;
                    let emitMess = "";
                    for( var i = 0; i < newWarning.length; i++ ){
                        emitMess = emitMess + newWarning[i] + "\n";
                    }
                    this.segmentScope.$emit("SET_WARNING_MESS",emitMess);
                    angular.element('#warningMess').modal('show');
                }
            } );
    } 
}

export default RepairOrderFormViewController;
