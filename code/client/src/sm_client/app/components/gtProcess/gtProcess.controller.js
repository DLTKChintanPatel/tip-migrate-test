// LINT_TAG 1A9B44724E4BF0FD0870FEB61154622B7690D162BE13E58F42A5B01E3C6D5F4D
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
import GridController from '../grid/grid.controller';
import { gridGetSelectedRowsDataAll } from '../grid/grid.controller';

class GtProcessController extends ComponentController {
    // constructor(name, dataService, $state, $stateParams, $q, doSync, $scope) {
    //     super(name, dataService, $state, $q, $scope);
    constructor(name, dataService, gtprocessdomain, gtprocessservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.name = "gtProcess";
        this.dataService = dataService;
        this.domain = gtprocessdomain;
        this.segmentScope = $scope;
        this.gtProcessService = gtprocessservice;
        this.$stateParams = $stateParams;
        this.timeout = $timeout;
        this.$state = $state;
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
        $log.info("userData: ", this.userData);
        this.procedureCodeGridContainer = this.enums.PROCEDURE_CODE_LIST_GRID_CONTAINER;
        this.activate();
    }

    init() {
        this.calibrationTypeList = [
            { "id": 'I', "name": this.vari[0].INSPECTION_CALIBRATION },
            { "id": 'N', "name": this.vari[0].NEW_ARTICLE },
        ];
        this.resetPmTypeList();
        this.defaultPmType = null;
        this.temperature = null;
        this.humidity = null;
        this.allPreventMaintenanceData = [];
        this.procedureCodeList = [];
    }

    resetPmTypeList() {
        this.pmTypeList = [
            {   "id": 'newArticle', "name" : 'New Article'   },
            {   "id": 'semiAnnual', "name" : 'Semi-Annual'   },
            {   "id": 'weekly', "name" : 'Weekly'   },
            {   "id": 'annual', "name" : 'Annual'   },
            {   "id": 'monthly', "name" : 'Monthly'   },
            {   "id": 'uses', "name" : 'Uses'   },
            {   "id": 'quarterly', "name" : 'Quarterly'   },
            {   "id": 'interval', "name" : 'Interval'   }
        ];
    }

    activate() {
        super.activate();
        this.init();
        this.getGtType();
    }

    getGtType() {
        let params = {
            gtType: this.userData.gtData.gtype,
            businessUnit: this.userData.businessUnit
        }
        return this.dataService.getGtType(params)
            .then(data => {
                data = angular.copy(data.data);
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#gtWarn').modal('show');
                } else {
                    this.domain.gtType = data.gtType;
                }
            })
    }

    canInitiate() {
        return (this.domain && this.domain.gtSelectRow && this.domain.gtSelectRow.toolNum && this.domain.gtSelectRow.inspStatus == 'W')
    }

    initiate() {
        this.init();
        this.assetNumber = this.domain.gtSelectRow.toolNum;
        if(this.domain.processChoice == 'C') {  //Calibration
            this.dynamicPrefixType = this.calibrationTypeList.find(x => x.id === 'I');
            this.initModalLabel = this.vari[0].SET_DYNAMIC_PARAMETERS.replace( "%1%", this.domain.gtType.calScreenDesc? this.domain.gtType.calScreenDesc : "" );
            this.typeLabel = (this.domain.gtType.calScreenDesc? this.domain.gtType.calScreenDesc + " " : "") + this.vari[0].TYPE;
            angular.element('#initCalModal').modal('show');
        } else { //PM
            this.defaultPmType = this.pmTypeList.find(x => x.name === this.domain.gtSelectRow.pmType);
            this.procedureListGridConfig = this.getProcedureListGridConfigs();
            this.getMasterPreventiveMaintenance().then(data => {
                //Prepare the procedure code list
                this.procedureCodeList = this.allPreventMaintenanceData.filter(item => item.pmStatus == 'N');
                this.enableDisablePmType();
            })
            angular.element('#initPmModal').modal('show');
                }
            }

    initOkClick() {
        let params = {
            isInit : true,
            businessUnit : this.userData.businessUnit,
            assetNumber: this.assetNumber,
            processInit: {
                calType : this.domain.processChoice,
                temperature: this.temperature,
                humidity: this.humidity,
            }
        }
        if(this.domain.processChoice == 'C') {  //Calibration
            angular.element('#initCalModal').modal('hide');
            params.processInit.toolsType = this.dynamicPrefixType.id;
        } else {
            angular.element('#initPmModal').modal('hide');
            params.prevMaintenanceList = gridGetSelectedRowsDataAll(this.procedureCodeGridContainer);
            for(let i = 0; i< this.pmTypeList.length; i++) {
                params.processInit[this.pmTypeList[i].id] = this.pmTypeList[i].selected;
            }
        }
        this.dataService.saveUpdateGtProcess(params).then( data => {
            data = data.data;
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                angular.element('#gtWarn').modal('show');
            } else {
                this.domain.toolCriteria = data.data.toolCriteria;
                this.navigateToState('app.gtprocess.gtprocesstoolcriteria');
            }
        });
    }

    getProcedureListGridConfigs (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getProcedureListGridColumns( this.vari[0] );
        gridConfig.selection = {
            "mode": 'multiple'
        }
        gridConfig.height = 260
        return gridConfig;
    }

    getProcedureListGridColumns(lang){
        let columns = [
           {            
               alignment: 'center',
               dataField: 'commRefNum',
               caption: lang.PROCEDURE_CODE
           }, 
           {
                alignment: 'center',
                dataField: 'pmDueDate',
                dataType: 'date',
                caption: lang.DATE_NEXT_PM_DUE
            },
            {
                alignment: 'center',
                dataField: 'intervalType',
                caption: lang.INTERVAL_TYPE
            },
            {
                alignment: 'center',
                dataField: 'intervalsQtyToDate',
                caption: lang.CURRENT_INTERVAL
            },
            {
                alignment: 'center',
                dataField: 'pmLastIntervalCompleted',
                caption: lang.LAST_INTERVAL_COMPLETED 
            },
            {
                alignment: 'center',
                dataField: 'pmIntervalFrequency',
                caption: lang.INTERVAL_FREQUENCY 
            },
            {
                alignment: 'center',
                dataField: 'pmIntervalsDue',
                caption: lang.INTERVAL_DUE 
            }
        ]
        return columns;
    }

    enableDisablePmType() {
        for(let i = 0; i < this.allPreventMaintenanceData.length; i++) {
            for(let j = 0; j < this.pmTypeList.length; j++) {
                if(this.pmTypeList[j].name == this.allPreventMaintenanceData[i].pmType && (this.allPreventMaintenanceData[i].pmStatus == 'N' || this.allPreventMaintenanceData[i].pmStatus == 'C')) {
                    this.pmTypeList[j].available = true;
                } else if(this.pmTypeList[j].name == this.allPreventMaintenanceData[i].pmType && this.allPreventMaintenanceData[i].pmStatus == 'S') {
                    this.pmTypeList[j].alreadyStarted = true;
                }
            }
        }
        for(let i = 0; i< this.pmTypeList.length; i++) {
            if(this.pmTypeList[i].name == this.defaultPmType.name) {
                this.pmTypeList[i].selected = true;
            }
        }
    }

    performAllPmDue() {
        for(let i = 0; i< this.pmTypeList.length; i++) {
            if(this.pmTypeList[i].available) {
                this.pmTypeList[i].selected = true;
            }
        }
    }

    resetToSelectedPm() {
        this.resetPmTypeList();
        this.enableDisablePmType();
    }

    getMasterPreventiveMaintenance(){
        let params={
            toolNum: this.domain.gtSelectRow.toolNum,
            businessUnit: this.domain.gtSelectRow.businessUnit
        };
        return this.dataService.getgtMasterPreventiveMaintenance(params)
            .then(data=>{
                data = data.data;
                if(data.message){
                    this.warningMessage = this.getVariMessage(data.message);
                    angular.element('#gtWarn').modal('show');
                }
                else{
                    this.allPreventMaintenanceData = data.gtPreventMaintenanceList;
                }
            })
    }

    createNewSegment() {
        this.domain.createRecord();
        this.domain.selectedGtProcessData.gtsn = 0;
        this.domain.selectedGtProcessData.businessUnit = this.userData.businessUnit;
        this.navigateToState('app.gtprocess.gtprocessident');
    }

    cancelData() {
        if (this.domain.newRecord) {
            if (this.domain.gtSelectRow) {
                this.domain.saveCancel();
                this.segmentScope.$broadcast('CANCEL_DATA');
            } else {
                this.domain.saveCancel();
                this.navigateToState('app.gtprocess.gtprocesslist');
            }
        } else {
            this.domain.saveCancel();
            this.segmentScope.$broadcast('CANCEL_DATA');
        }

    }

    triggerSave() {
        this.segmentScope.$broadcast('SAVE_DATA');
    }


    saveGtProcessDataToDb() {
        if(this.$state.current.name.includes("gtprocess.gtprocesspmresults") || this.$state.current.name.includes("gtprocess.gtprocesscaliresults")){
            this.segmentScope.$broadcast('SAVE_DATA_IN_RESULTS');
        }
        else{ 
            if(this.domain.newRecord || this.domain.recordEdited) {
                let gtProcessParams = {};
                gtProcessParams = angular.copy(this.domain.gtProcess);
                gtProcessParams.isNew = this.domain.newRecord;
                this.dataService.saveUpdateGtProcess(gtProcessParams).then(data => {
                    data = data.data;
                    if (data.message) {
                        this.warningMessage = this.getVariMessage(data.message);
                        angular.element('#gtWarn').modal('show');
                    } else {
                        this.domain.toolCriteria = data.data.toolCriteria;
                    }
                });
            }
        }
    }

    triggerDelete() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element('#gtProcessWarningDelete').modal('show');
    }

        
    deleteSegment() {

        let params = {
            businessUnit: this.userData.businessUnit,
            toolNum: this.domain.currentSelectedRecord.toolNum,
            isDeleting: true
        }
        this.dataService.saveUpdateGtProcess(params).then(data => {
            data = data.data;
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                angular.element('#gtWarn').modal('show');
            } else {
                this.domain.toolCriteria = data.data.toolCriteria;
            }
        });
    }

    navigateToState(stateName, params, reloadPage) {
        if (reloadPage) {
            this.$state.go(stateName, params, { "reload": stateName });
        } else {
            this.$state.go(stateName, params);
        }
    }

}

export default GtProcessController;