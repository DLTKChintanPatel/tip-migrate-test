'use strict';
import $log from '../../../hiram-logger.js';
import ComponentController from '../components.controller';

class WostatusController extends ComponentController {
    constructor(dataService, $state, $stateParams, $q, WOStatusService, $scope, WOStatusDomain) {
        super('wostatus', dataService, $state, $q, $scope);

        $log.info('WOStatusService', WOStatusService);
        this.$stateParams = $stateParams;
        this.name = 'wostatus';
        this.wostatusservice = WOStatusService;
        this.domain = WOStatusDomain.getData();
        this.isSerailized = super.getUser().getIsSerialized();
        // if ($stateParams.serials) {
        //     this.isSerailized = angular.isArray($stateParams.serials) && $stateParams.serials.length > 0;
        // }
        this.hasRepairOrder = false;
        this.repairOrderView = this.domain.repairOrderView;
        this.showIpGrid = false;
        this.showTiGrid = false;
        this.partIsOnHold = false;
        this.gridIpInspectConfig = this.gridConfigurationInspections;
        this.gridNonconformanceConfig = this.gridConfigurationNonconformance;
        this.gridSourceTraceConfig = this.gridConfigurationTrace;
        this.gridTestInspectConfig = this.gridConfigurationTestInspect;

        this.ncData = null;

        this.wostatusservice.getWorkOrderHasRepairOrder().then(result => {
            this.hasRepairOrder = result.hasRepairOrder;
            let viewAll = true;  //Show All Operations if this is the first time the user accesses this screen.
            if (angular.isDefined(this.domain.viewAllOperations))
                viewAll = this.domain.viewAllOperations;
            this.setViewWorkOrderTypeAndQuery(viewAll);
        });
        super.activate();
    }

    get gridConfigurationNonconformance() {
        var gridColumns = [
            {
                alignment: "center",
                dataField: 'workOrder',
                caption: 'Work Order',
                visibleIndex: 1
            }, {
                alignment: "center",
                dataField: 'sn',
                caption: 'Serial Number'
                //visible: this.isSerailized
            }, {
                alignment: "center",
                dataField: 'ncsn',
                caption: 'Ncsn',
                visible: false
            }, {
                alignment: "center",
                dataField: 'operationCode',
                caption: 'Operation Code'
            }, {
                alignment: "center",
                dataField: 'stepOrder',
                caption: 'Operation'
            }, {
                alignment: "center",
                dataField: 'ncnumber',
                caption: 'NC Number'
            }, {
                alignment: "center",
                dataField: 'ncStatus',
                caption: 'Status'
            }, {
                alignment: "center",
                dataField: 'ncDateCreat',
                caption: 'Date Started',
                dataType: 'string'//,
                //format: 'MM/dd/yyyy HH:mm'
            }, {
                alignment: "center",
                dataField: 'ncInspector',
                caption: 'Author'
            }, {
                alignment: "center",
                dataField: 'ncDateCls',
                caption: 'Date Completed',
                dataType: 'string'//,
                //format: 'MM/dd/yyyy'
            }, {
                alignment: "center",
                dataField: 'whoModified',
                caption: 'Revised By'
            }, {
                alignment: "center",
                dataField: 'printLabels',
                caption: 'Print',
                cellTemplate: (container, options) => {
                    if (options.displayValue == 'T') {
                        container[0].innerHTML = `<i class="glyphicon glyphicon-download-alt show-pointer" style="color:blue"></i>`;
                    }
                    else {
                        container[0].innerHTML = `<i class="glyphicon glyphicon-download-alt show-pointer" style="color:silver"></i>`;
                    }
                }
            }
        ];

        let result = {
            bindingOptions: {
                dataSource: 'vm.gridDataSourceNonconformance'
            },
            allowColumnReordering: true,
            allowColumnResizing: true,
            columns: gridColumns,
            //dataSource: this.gridDataSourceNonconformance,
            headerFilter: {
                visible: true
            },
            rowAlternationEnabled: true,
            onCellClick: this.onNcCellClick,
            //onRowClick: (e) => {
            //    this.clickNonconformance(e.data)
            //},
            selection: { mode: 'single' },
            // stateStoring: {
            //     enabled: true,
            //     type: 'localStorage',
            //     storageKey: 'wo_noncon'
            // },
            pager: {
                showNavigationButtons: false,
                visible: true
            },
            paging: {
                pageSize: 2
            },
            stateStoring: {
                enabled: true,
                savingTimeout: 5000,
                type: 'custom',
                customLoad: () => {
                    return this.dataService.getGridLayout(super.getUser(), 'wononconformance');
                },
                customSave: (e) => {
                    return this.dataService.setGridLayout(super.getUser(), 'wononconformance', e);
                }
            },
            wordWrapEnabled: false
        };
        return result;
    }

    onNcCellClick(clickedCell) {
        //NOTE: cellClick fires before rowClick.
        //http://js.devexpress.com/Documentation/ApiReference/UI_Widgets/dxDataGrid/Events/?version=15_2&approach=AngularJS#cellClick

        $log.info('WostatusController::onCellClick', clickedCell);
        let rowIndex = clickedCell.row.rowIndex;
        let data = clickedCell.row.data; 
        const dataField = clickedCell.column.dataField;
        if (data && (rowIndex >= 0) && (dataField == 'printLabels') )  {
            if (data.printLabels == 'T') {
                this.vm.ncData = data;
                this.vm.downloadReport();
            }
        }
        else {
            this.vm.clickNonconformance(data);
        }
    }

    downloadReport() {
        let form = this.constructDownloadForm();
        form.submit();
        document.body.removeChild(form);
        return;
    }

    constructDownloadForm() {
        this.API_BASE_URL = this.dataService.API_BASE_URL;
        var url = this.API_BASE_URL + "nc/getLabel";
        var form = document.createElement("form");
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";

        this.addFieldsToDownloadForm(form);

        document.body.appendChild(form);

        return form;
    }

    addFieldsToDownloadForm(form) {
        let params = this.prepParamsForReport();

        Object.keys(params).forEach(function (key) {
            var value = params[key];

            var hiddenField = document.createElement("input");
            hiddenField.setAttribute("type", "hidden");
            hiddenField.setAttribute("name", key);
            hiddenField.setAttribute("value", value);

            form.appendChild(hiddenField);
        });
    }

    prepParamsForReport() {
        let params = {};
        params.ncsn = this.ncData.ncsn;
        params.businessUnit = this.$state.$current.locals.globals.user.getBusinessUnit();
        return params;
    }

    get gridConfigurationInspections() {

        var gridColumns = [
            {
                alignment: "center",
                dataField: 'workOrder',
                caption: 'Work Order'
            }, {
                alignment: 'center',
                dataField: 'serialNum',
                caption: 'Serial Number'
                //visible: this.isSerailized
            }, {
                alignment: 'center',
                dataField: 'operationCode',
                caption: 'Operation Code'
            }, {
                alignment: 'center',
                dataField: 'stepOrder',
                caption: 'Operation'
            }, {
                alignment: 'center',
                dataField: 'ipsn',
                caption: 'Sequence Number'
            }, {
                alignment: 'center',
                dataField: 'inspStatus',
                caption: 'Status',
                dataType: 'string'
            }, {
                alignment: 'center',
                dataField: 'dateInsp',
                caption: 'Date Started',
                dataType: 'string'//,
                //format: 'MM/dd/yyyy HH:mm:ss'
            }, {
                alignment: 'center',
                dataField: 'startedBy',
                caption: 'Started By'
            }, {
                alignment: 'center',
                dataField: 'dateCompleted',
                caption: 'Date Completed',
                dataType: 'string'//,
                //format: 'MM/dd/yyyy'
            }, {
                alignment: 'center',
                dataField: 'inspBy',
                caption: 'Inspected By'
            }, {
                alignment: 'center',
                dataField: 'ncNumber',
                caption: 'Linked NC'
            }, {
                alignment: 'center',
                dataField: 'ncStatus',
                caption: 'NC Status'
            }
        ];
        let result = {
            bindingOptions: {
                dataSource: 'vm.gridDataSourceInspections'
            },
            allowColumnReordering: true,
            allowColumnResizing: true,
            columns: gridColumns,
            headerFilter: { visible: true },
            rowAlternationEnabled: true,
            onRowClick: (e) => {
                this.clickIPInspection(e.data)
            },
            selection: { mode: 'single' },
            // stateStoring: { enabled: true,
            //                 type: 'localStorage',
            //                 storageKey: 'wo_insp' },
            paging: {
                pageSize: 2
            },
            pager: {
                showNavigationButtons: false,
                visible: true
            },
            stateStoring: {
                enabled: true,
                savingTimeout: 5000,
                type: 'custom',
                customLoad: () => {
                    return this.dataService.getGridLayout(super.getUser(), 'woinspection');
                },
                customSave: (e) => {
                    return this.dataService.setGridLayout(super.getUser(), 'woinspection', e);
                }
            },
            wordWrapEnabled: false
        };

        return result;
    }

    get gridConfigurationTrace() {
        var gridColumns = [
            {
                alignment: "center",
                dataField: 'workOrder',
                caption: 'Work Order'
            }, {
                alignment: "center",
                dataField: 'ulSerialNumber',
                caption: 'Serial Number',
                visible: this.isSerailized
            }, {
                alignment: "center",
                dataField: 'lotCode',
                caption: 'Lot Code',
                visible: !this.isSerailized
            }, {
                alignment: "center",
                dataField: 'isConfigComplete',
                caption: 'Completed'
            }, {
                alignment: "center",
                dataField: 'deviceApproved',
                caption: 'Approved'
            }, {
                alignment: "center",
                dataField: 'ulOperation',
                caption: 'Operation Code'
            }, {
                alignment: "center",
                dataField: 'dateModified',
                caption: 'Date Revised',
                dataType: 'string'//,
                //format: 'MM/dd/yyyy'
            }, {
                alignment: "center",
                dataField: 'whoModified',
                caption: 'Revised By'
            }, {
                dataField: 'ulPartNumber',
                allowEditing: false,
                visible: false
            }
        ];
        let result = {
            bindingOptions: {
                dataSource: 'vm.gridDataSourceTrace'
            },
            allowColumnReordering: true,
            allowColumnResizing: true,
            columns: gridColumns,
            headerFilter: {
                visible: true
            },
            rowAlternationEnabled: true,
            onRowClick: (e) => {
                this.clickTraceableConfig(e.data);
            },
            selection: { mode: 'single' },
            // stateStoring: {
            //     enabled: true,
            //     type: 'localStorage',
            //     storageKey: 'wo_trace'
            // },
            pager: {
                showNavigationButtons: false,
                visible: true
            },
            paging: {
                pageSize: 2
            },
            stateStoring: {
                enabled: true,
                savingTimeout: 5000,
                type: 'custom',
                customLoad: () => {
                    return this.dataService.getGridLayout(super.getUser(), 'wotrace');
                },
                customSave: (e) => {
                    return this.dataService.setGridLayout(super.getUser(), 'wotrace', e);
                }
            },
            wordWrapEnabled: false
        };

        return result;
    }

    get gridConfigurationTestInspect() {
        var gridColumns = [
            {
                alignment: "center",
                dataField: 'workOrder',
                caption: 'Work Order'
            }, {
                alignment: "center",
                dataField: 'serialnum',
                caption: 'Serial Number'
            }, {
                alignment: "center",
                dataField: 'snsn',
                caption: 'Sequence Number'
            }, {
                alignment: "center",
                dataField: 'dateCodeQuantity',
                caption: 'Insp. Qty'
            }, {
                alignment: "center",
                dataField: 'defectQty',
                caption: 'Defect Quantity'
            }, {
                alignment: "center",
                dataField: 'defectnum',
                caption: 'Defect Code',
            }, {
                alignment: "center",
                dataField: 'retestInsp',
                caption: 'Reinspection',
                dataType: 'boolean'
            }, {
                alignment: "center",
                dataField: 'operation',
                caption: 'Operation Code'
            }, {
                alignment: "center",
                dataField: 'stepOrder',
                caption: 'Operation'
            }, {
                alignment: "center",
                dataField: 'stepOrderSub',
                caption: 'Sub Step Order'
            }, {
                alignment: "center",
                dataField: 'opdatetime',
                caption: 'Date Completed'
            }, {
                alignment: "center",
                dataField: 'operator',
                caption: 'Completed By'
            }
        ];

        let result = {
            bindingOptions: {
                dataSource: 'vm.gridDataSourceTestInspect'
            },
            allowColumnReordering: true,
            allowColumnResizing: true,
            columns: gridColumns,
            headerFilter: {
                visible: true
            },
            rowAlternationEnabled: true,
            selection: { mode: 'single' },
            pager: {
                showNavigationButtons: false,
                visible: true
            },
            paging: {
                pageSize: 2
            },
            stateStoring: {
                enabled: true,
                savingTimeout: 5000,
                type: 'custom',
                customLoad: () => {
                    return this.dataService.getGridLayout(super.getUser(), 'wotestinspect');
                },
                customSave: (e) => {
                    return this.dataService.setGridLayout(super.getUser(), 'wotestinspect', e);
                }
            },
            wordWrapEnabled: false
        };

        return result;
    }

    clickIPInspection(row) {
        $log.info("clickIPInspection: ", row);
        if (this.partIsOnHold) {
            this.warningMessage = "The Part is on Hold, editing the Inspection is not allowed.";
            angular.element('#warningMess').modal('show');
        } else if (!row.userHasSkill) {
            this.warningMessage = "You have not been assigned the required Skill Level or the required Skill Level has expired.";
            angular.element('#warningMess').modal('show');
        } else {
            let params = this.setQueryParms(row);
            $log.info('navigateToIPDetail', params);
            this.$state.go('app.ipinspection.ipinspectiondetail', { data: params, fromState: 'app.wostatus', readOnly: this.repairOrderView });
        }
    }
    clickTestInspect(row) {
        if (!row.userHasSkill) {
            this.warningMessage = "You have not been assigned the required Skill Level or the required Skill Level has expired.";
            angular.element('#warningMess').modal('show');
        } else {
            let params = this.setQueryParms(row);
            $log.info('navigateToTestInspect', params);
            this.$state.go('app.testinspect.testinspectcreate', { data: params });
        }
    }

    clickNonconformance(row) {
        if (!row.userHasSkill) {
            this.warningMessage = "You have not been assigned the required Skill Level or the required Skill Level has expired.";
            angular.element('#warningMess').modal('show');
        } else {
            //Based on status.
            switch (row.ncStatus.toLowerCase()) {
                case 'new':
                    this.navToNCCreate(row);
                    break;
                case 'spr':
                case 'wca':
                case 'wpd':
                case 'wa':
                    //Redirect to TipQAWeb and allow to process further instead.
                    this.redirectNc(row.ncsn);
                    break;
                case 'wcl':
                case 'cls':
                    this.navToNCClosure(row);
                    break;
                case 'wd':
                    if (row.activateDispositionManager == 'T') {
                        this.navigateToDispositionManager(row, null, false, null, 'app.wostatus', this.repairOrderView);
                    } else {
                        //Redirect to TipQAWeb and allow to process further instead.
                        this.redirectNc(row.ncsn);
                        
                        // $log.error("navigateBasedOnStatus: Navigation didn't occur since the status of the nonconformance has no associated business rules for navigation");
                        // const message = "Navigation didn't occur since the status of the nonconformance has no associated business rules for navigation. The status is WD.";
                        // this.warningMessage = message;
                        // angular.element('#warningMess').modal('show');
                    }
                    break;
                case 'wcl':
                case 'cls':
                    this.navToNCClosure(row);
                    break;
                default:
                    $log.error("navigateBasedOnStatus: Navigation didn't occur since the status of the nonconformance has no associated business rules for navigation");
                    break;
            }
        }
    }

    redirectNc(ncsn) {
        if (ncsn > 0) {
            let params = {
                client: "TIPQA"
            }
            this.dataService.getSystemProperties(params).then(propertyInfo => {
                $log.info('system property info: ', propertyInfo);
                if (propertyInfo.message) {
                    this.$state.go('error', {
                        data: propertyInfo.message
                    });
                }
                else {
                    let redirectUrlHost = propertyInfo.data[0].TIPQA_WEB_REDIRECT_URL_PREFIX_HOST;  //"10.0.1.133:8080"
                    let redirectUrlPathName = propertyInfo.data[0].TIPQA_WEB_REDIRECT_URL_PREFIX_PATHNAME;  //"/TipQAWeb/views"
                    $log.info("TIPQA_WEB_REDIRECT_URL_PREFIX_HOST=" + redirectUrlHost);
                    $log.info("TIPQA_WEB_REDIRECT_URL_PREFIX_PATHNAME=" + redirectUrlPathName);
                    if (redirectUrlHost != "") {
                        //let url = new URL(currentUrl);
                        let url = new URL(window.location.href);

                        //new protocol remains the same
                        url.host = redirectUrlHost;

                        let redirectUrlPathNameExt = "";
                        if (propertyInfo.data[0].THIRD_PARTY_AUTHENTICATION == 'TRUE' && propertyInfo.data[0].TIP_AUTHENTICATION == 'TRUE' && propertyInfo.data[0].SAML_AUTHENTICATION == 'TRUE') {
                            alert("security.properties is invalid. Please contact your administrator");
                        } else if (propertyInfo.data[0].THIRD_PARTY_AUTHENTICATION == 'TRUE' && propertyInfo.data[0].TIP_AUTHENTICATION == 'TRUE') {
                            alert("security.properties is invalid. Please contact your administrator");
                        } else if (propertyInfo.data[0].THIRD_PARTY_AUTHENTICATION == 'TRUE' && propertyInfo.data[0].SAML_AUTHENTICATION == 'TRUE') {
                            alert("security.properties is invalid. Please contact server administrator");
                        } else if (propertyInfo.data[0].TIP_AUTHENTICATION == 'TRUE' && propertyInfo.data[0].SAML_AUTHENTICATION == 'TRUE') {
                            alert("security.properties is invalid. Please contact your administrator");
                        } else if (propertyInfo.data[0].TIP_AUTHENTICATION == 'TRUE') {
                            redirectUrlPathNameExt = "/login.html";
                        } else if (propertyInfo.data[0].THIRD_PARTY_AUTHENTICATION == 'TRUE') {
                            if (propertyInfo.data[0].THIRD_PARTY_AUTHENTICATION_URL) {
                                redirectUrlPathNameExt = propertyInfo.data[0].THIRD_PARTY_AUTHENTICATION_URL;
                            } else {
                                alert("Contact your administrator to set third partly authentication URL.");
                            }
                        } else if (propertyInfo.data[0].SAML_AUTHENTICATION == 'TRUE') {
                            redirectUrlPathNameExt = "../saml/login";
                        } else if (propertyInfo.data[0].THIRD_PARTY_AUTHENTICATION == 'FALSE' && propertyInfo.data[0].TIP_AUTHENTICATION == 'FALSE' && propertyInfo.data[0].SAML_AUTHENTICATION == 'FALSE') {
                            alert("Contact your administrator to set authentication provider.");
                        } else {
                            alert("Security.properties is invalid. Please contact your administrator");
                        }

                        if (redirectUrlPathNameExt !== "") {
                            url.pathname = redirectUrlPathName + redirectUrlPathNameExt;
                            url.searchParams.set("state", "app.nonconformance.ncidentification");
                            url.searchParams.set("ncsn", ncsn);
                            url.searchParams.set("businessUnit", this.$state.$current.locals.globals.user.getBusinessUnit());
                            url.hash = "#!/app/transfer";
                            //let newUrl = url.protocol + "//" + redirectUrl + url.pathname;
                            let newUrl = url.href;

                            $log.info("newUrl=" + newUrl);
                            //window.location.replace(newUrl);
                            window.open(newUrl, "_blank");  //in a separate tab
                        }
                    }
                }
            });
        }
    }

    navigateToDispositionManager(row, ncData, fromIP, ipStateData, fromState, readOnly) {
        var param = {
            nonconformanceListDto: row,
            ncData: ncData,
            linkFromIP: fromIP,
            ipStateData: ipStateData,
            fromState: fromState,
            readOnly: readOnly
        };
        $log.info('navigateToDispositionManager', [row, ncData, fromIP, ipStateData, fromState, readOnly]);
        this.$state.go('app.nonconformance.ncdispositionmanager', param);
    }
    navToNCCreate(row) {
        var params = { ncCreateObj: null, nonconformanceListDto: row, ncSerial: null, fromState: 'app.wostatus', readOnly: this.repairOrderView };
        $log.info('navigateToNCCreate', params);
        this.$state.go('app.nonconformance.nccreate', params);
    }
    navToNCClosure(row) {
        $log.info('navigateToNCClose', row);
        this.$state.go('app.nonconformance.ncclosure', { nonconformanceListDto: row, taskPlanComplete: null, closureComments: null, originalClosureComments: null, readOnly: this.repairOrderView });
    }
    clickTraceableConfig(row) {
        let params = {
            ulLotCode: row.lotCode,
            ulSerialNumber: row.ulSerialNumber,
            ulPartNumber: row.ulPartNumber,
            isSerialized: this.isSerailized
        }
        params = this.setQueryParms(params);
        params.fromState = 'app.wostatus';
        params.readOnly = this.repairOrderView;
        $log.info('navigateToTCDetail', params);
        this.$state.go('app.traceableconfiguration.tcdetail', { data: params });
    }
    setQueryParms(data) {
        return angular.merge({}, super.getUser().getUserData(), data);
    }
    setrepairOrderViewAndQuery(repairOrderView) {
        if (repairOrderView) { //Keep highlighing consistent after pressing the button. //http://stackoverflow.com/questions/23443579/how-to-stop-buttons-from-staying-depressed-with-bootstrap-3
            $("#repairOrderView").blur();
        } else {
            $("#viewWorkOrder").blur();
        }
        this.repairOrderView = repairOrderView;
        this.domain.repairOrderView = repairOrderView;
        this.getWOStatus(this.viewAll, this.repairOrderView);
    }
    setViewWorkOrderTypeAndQuery(viewAll) {
        //JPC 3/29/16 ID#31951 http://stackoverflow.com/questions/23443579/how-to-stop-buttons-from-staying-depressed-with-bootstrap-3
        if (viewAll) {
            $("#viewAll").blur();
        } else {
            $("#viewCurrent").blur();
        }
        this.viewAll = viewAll;
        this.domain.viewAllOperations = viewAll;
        this.getWOStatus(this.viewAll, this.repairOrderView);
    }
    getWOStatus(viewAll, repairOrderView) {
        return this.wostatusservice.getWOStatus(viewAll, repairOrderView).then(data => {
            if (data.message) {
                $log.info('Looks like an exception occured during WO Status request processing', data.message);
                this.$state.go('error', { data: data.message });
            }
            this.gridDataSourceInspections = { store: data.ip };
            this.gridDataSourceNonconformance = { store: data.nc };
            this.gridDataSourceTrace = { store: data.tc };
            this.gridDataSourceTestInspect = { store: data.ti };
            this.showIpGrid = false;
            this.showTiGrid = false;
            this.partIsOnHold = data.partIsOnHold;
            if (angular.isArray(data.ip)) {
                data.ip.forEach((element) => {
                    if (element.operationMethod !== "S") {
                        this.showIpGrid = true;
                    }
                }, this);
            }

            if (angular.isArray(data.ti)) {
                data.ti.forEach((element) => {
                    if (element.operationMethod === "S") {
                        this.showTiGrid = true;
                    }
                }, this);
            }

            $("#gridContainerInsp").dxDataGrid("instance").columnOption('workOrder', 'visible', repairOrderView);
            $("#gridContainerInsp").dxDataGrid("instance").columnOption('startedBy', 'visible', !repairOrderView);
            $("#gridContainerNC").dxDataGrid("instance").columnOption('workOrder', 'visible', repairOrderView);
            $("#gridContainerNC").dxDataGrid("instance").columnOption('ncInspector', 'visible', !repairOrderView);
            $("#gridContainerTrace").dxDataGrid("instance").columnOption('workOrder', 'visible', repairOrderView);
            $("#gridContainerTestInsp").dxDataGrid("instance").columnOption('workOrder', 'visible', repairOrderView);
            let showSerialNumColumn = repairOrderView || this.isSerailized;
            $("#gridContainerInsp").dxDataGrid("instance").columnOption('serialNum', 'visible', showSerialNumColumn);
            $("#gridContainerNC").dxDataGrid("instance").columnOption('sn', 'visible', showSerialNumColumn);

            if (angular.isArray(data.ip) && data.ip.length < 2) {
                $("#gridContainerInsp").dxDataGrid("instance").option('height', 120);
            }
            if (angular.isArray(data.nc) && data.nc.length < 2) {
                $("#gridContainerNC").dxDataGrid("instance").option('height', 120);
            }
            if (angular.isArray(data.tc) && data.tc.length < 2) {
                $("#gridContainerTrace").dxDataGrid("instance").option('height', 120);
            }
            if (angular.isArray(data.ti) && data.ti.length < 2) {
                $("#gridContainerTestInsp").dxDataGrid("instance").option('height', 120);
            }
        });
    }
}

export default WostatusController;
