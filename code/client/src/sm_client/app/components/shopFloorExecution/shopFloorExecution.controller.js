'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
import GridController from '../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../grid/grid.controller';


class ShopFloorExecutionController extends ComponentController{
    constructor(name, dataService, shopfloorexecutiondomain,shopfloorexecutionservice, $state, $stateParams, $q, $scope, $timeout){
        super(name, dataService, $state, $q, $scope);
        this.domain = shopfloorexecutiondomain; 
        this.Scope = $scope.vm;       

        this.QEBase = [
            { "key": "WO",
              "display": "WORK_ORDER"},
            { "key": "SN",
              "display":  "SERIAL_NUMBER"},
            { "key": "PN",
              "display": "PART_NUMBER"},
            { "key": "LO",
              "display": "LAST_OP_CODE"},
            { "key": "NO",
              "display": "NEXT_OP_CODE"}
        ];

        // this.$stateParams = $stateParams;
        this.caTypeListGridContainer = 'caTypeListGridContainer';
        this.caTypeListConfigGenericName = 'catypelist';
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.shopfloorexecutionservice = shopfloorexecutionservice;
        this.vari = this.dataService.returnLanguage();
        this.getPwadmin();
        
        if (!this.vari){
            this.initLanguage($timeout);
        } 

        let self = this;
        if (this.vari) {
            if ( this.domain.QEChoices.length == 0 ) {
                this.buildQuickEntry(this.vari[0]);
            }
        } else {
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                if ( self.domain.QEChoices.length == 0 ) {
                    self.buildQuickEntry(self.vari[0]);
                }
            });
        } 

        
        $scope.$on('UPDATE_LANG',function(event,arg){
            self.vari = self.dataService.returnLanguage();
            self.buildQuickEntry(self.vari[0]);
        });
        
        this.headerWorkOrder = '';
        this.headerOrderQuantity = '';
        this.headerPartNumber = '';

        if ( ! this.domain.QEChoice ) {
            this.getQEChoice();
        }
        this.QEValue = "";
    }

    qeQueryBegin() {
        $log.info("qeQueryBegin");

        // TODO what do we do when querying?
    }

    buildQuickEntry(lang) {
        if ( this.domain.QEChoices ) {
            this.domain.QEChoices.splice(0, this.domain.QEChoices.length); // clear array
        } else {
            this.domain.QEChoices = [];
        }
        for ( let i = 0 ; i < this.QEBase.length ; i++ ) {
            let entry = {};
            entry.id = this.QEBase[i].key;
            entry.name = lang[this.QEBase[i].display];
            this.domain.QEChoices.push(entry);
        }
    }

    openQEMRU() {
        $log.info("openQEMRU");
        // TODO
    }

    openQEFind() {
        $log.info("openQEFind");
        // TODO
    }

    changeQEChoice() {
        $log.info("changeQEChoice");
        // TODO save choice
    }

    getQEChoice() {
        $log.info("getQEChoice");
        this.domain.QEChoice = "WO";
        // TODO retrieve choice from DB
    }


    setHeader(wo, qty, pn) {
        this.headerWorkOrder = wo;
        this.headerOrderQuantity = qty;
        this.headerPartNumber = pn;
    }

    //get SFE PwAdmin Data
    getPwadmin(){
        let params = {
            loginId: this.userData.loginId,
            businessUnit: this.userData.businessUnit
        }
        this.dataService.getSFEPwAdmin(params)
            .then(data => {
                $log.info('get sfepwadmin: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });
                } else {
                    this.domain.setSfePwadmin(data.data.sfePwAdmin);
                    this.sfePwadmin = data.data.sfePwAdmin;
                }

            });
    }

    //Set the header information 
    setHeaderInfo(rowData, thisScope) {
        if(rowData){
            thisScope.woNumber = rowData.workOrder;
            thisScope.woStatus = rowData.workOrderStatus;
            thisScope.partNumber = rowData.partNumber;
            thisScope.partNumberDesc = rowData; //TODO Update field when query get updated.
            thisScope.partRevision = rowData.partRevision;
            thisScope.orderQty = rowData.orderQty;
            thisScope.routeRevision = rowData.routeRev; 
            thisScope.dateInSystem = rowData.adddate;
            thisScope.dateReleased = rowData.jobdate;
            thisScope.dateCompletionScheduled = rowData.schCompleteDate;
        }
    }

    clearHeader() {
        this.headerWorkOrder = '';
        this.headerOrderQuantity = '';
        this.headerPartNumber = '';
    }

}

export default ShopFloorExecutionController;
