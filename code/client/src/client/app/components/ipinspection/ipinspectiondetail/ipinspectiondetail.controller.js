'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class IpinspectiondetailController extends ComponentController {
    constructor(IpDetailService, $state, $stateParams, dataService, $q) {
        super('ipinspectiondetail', dataService, $state, $q);

        this.Instructions = "Instructions will be presented to the user at a Criteria Level, including any attachments and Visible Image Presentation.";
        this.StandardRemark = "Example of Standard Remark / Attachment that will auto populate the Result Remarks text box if selected";
        this.ipDetailService = IpDetailService;

        this.operationStatus = [];
        this.defectCode = [];
        this.$stateParams = $stateParams;

        this.gridConfiguration = null;
        this.standardRemarkGridConfiguration = null;
        this.specificCriteriaDTOList = null;
        this.entryStateParameters = null;;
        this.data = null;

        this.activate();
    }

    activate() {
        this.getGridAndData();
        this.standardRemarkGridConfiguration = this.renderStandardRemarkGrid();
    }

    renderStandardRemarkGrid() {
        var data = [
            {
                "ID": 1,
                "Description": "Example Standard Remark 1",
                "BusinessUnit": "PRD"
            },
            {
                "ID": 2,
                "Description": "Example Standard Remark 2",
                "BusinessUnit": "PRD"
            },
            {
                "ID": 3,
                "Description": "Example Standard Remark 3",
                "BusinessUnit": "PRD"
            },
            {
                "ID": 4,
                "Description": "Example Standard Remark 4",
                "BusinessUnit": "PRD"
            }
        ];

        var gridColumns = [
            {
                alignment: "center",
                allowEditing: false,
                caption: 'Description',
                // cssClass: 'readonly',
                dataField: 'Description'
            }, {
                alignment: "center",
                allowEditing: false,
                caption: 'Business Unit',
                // cssClass: 'readonly',
                dataField: 'BusinessUnit'
            }
        ];

        var gridConfig = {
            dataSource: data,
            allowColumnReordering: true,
            allowColumnResizing: true,
            columnAutoWidth: true,
            editing: {
                editMode: 'cell',
                editEnabled: true
            },
            paging: {pageSize: 3},
            wordWrapEnabled: true,
            selection: {mode: 'single'},
            columns: gridColumns
        };
        return gridConfig;
    }


    navToShowHeader() {
        $log.info("NavToShowHeader");
        this.$state.go('app.ipshowheader',{data:this.entryStateParameters});
    };

    NavToIpInspection() {
        $log.info("NavToIpInspection");
        location.href = '#app/ipinspection';
    }

    NavToNcCriteriaSelect() {
        $log.info("NavToNcCriteriaSelect");
        location.href = '#app/ipnccriteriaselect';
    }

    changeInstructions(e) {
        $log.info('changeInstructions');
        $log.info(e.data);

        if (undefined !== e.data) {
            $log.info('ip memo()');
            $log.info('e.data')
            let parms = {
                serialnum: this.$stateParams.serialnum,
                steporder: this.$stateParams.steporder,
                substeporder: this.$stateParams.substeporder
            };

            return this.ipdetailservice.getIpInspectionMemo(parms)
                .then(data => {
                    this.Instructions = data.text;
                    return this.gridConfig;
                });
        }
        else {
            this.Instructions = '';
        }
    }

    renderTipTech() {



        // Lookup Data for drop downs
        var passFail = [
            {key: 'Pass', value: 'Pass'},
            {key: 'Fail', value: 'Fail'}
        ];

        // Configuration of the lookup datasource
        var lookups = {
            serialNumber: {
                dataSource: this.serialList,
                valueExpr: 'serialNum',
                displayExpr: 'serialNum'
            },
            passfail: {
                dataSource: passFail,
                valueExpr: 'key',
                displayExpr: 'value'
            },
            statusCodes: {
                dataSource: this.operationStatus,
                valueExpr: 'statusCode',
                displayExpr: 'statusCodeDesc'
            },
            defectCode: {
                dataSource: this.defectCode,
                valueExpr: 'businessUnit',
                displayExpr: 'defectCode'
            }
        };

        var gridConfig = {
            bindingOptions:{
                dataSource: 'vm.specificCriteriaDTOList'
            },
            allowColumnReordering: true,
            allowColumnResizing: true,
            columnAutoWidth: true,
            columns: this.ipDetailService.getIpInspectionDetailsColumns(lookups),
            editing: {
                editMode: 'cell',
                editEnabled: true
            },
            paging: {pageSize: 4},
            rowAlternationEnabled: true,
            onRowClick: (e)=> {
                this.changeInstructions(e);
            },
            selection: {mode: 'single'},
            wordWrapEnabled: true
        };
        return gridConfig;
    }

    isIpClosed(){
        return angular.isObject(this.data) && angular.equals(this.data.inspStatus,'C');
    }

    getGridAndData() {
        $log.info('ip details getData()');

        //Do we need to check on three parms for this.
        if (angular.isObject(this.$stateParams.data) && angular.isDefined(this.$stateParams.data.serials)) {

            //make sure we have these
            this.entryStateParameters = this.$stateParams.data;

            return this.ipDetailService.getIpInspectionDetails(this.$stateParams.data)
                .then(data => {

                    this.data = data;

                    $log.info('JSON data :' + JSON.stringify(data));
                    //Set the Status dropdown items list
                    this.operationStatus = data.gOperationStatusList;
                    $log.info('JSON data.gOperationStatusList :' + JSON.stringify(data.gOperationStatusList));
                    //Set the Defect Code dropdown items list
                    this.defectCode = data.defectCodeList;
                    $log.info('JSON data.defectCodeMap :' + JSON.stringify(data.defectCodeMap));
                    //Set the list of possible serial numbers on the inpsection.
                    this.serialList = data.serialList;
                    $log.info('JSON data.serialList :' + JSON.stringify(data.serialList));

                    this.gridConfiguration = this.renderTipTech();
                    this.specificCriteriaDTOList = data.specificCriteriaDTOList;

                    $log.info('JSON data.specificCriteriaDTOList :' + JSON.stringify(data.specificCriteriaDTOList));
                    return this.gridConfiguration;
                });
        }
    }
}


export default IpinspectiondetailController;
