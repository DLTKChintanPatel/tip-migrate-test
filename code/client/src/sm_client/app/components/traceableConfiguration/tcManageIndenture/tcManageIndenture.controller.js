// LINT_TAG F632E6CBBA21AB0876D56417FA29C6B989CB6B74835A56469F39C057380DAA14
'use strict';
import $log from 'hlog';
import TraceableConfigurationController from '../traceableConfiguration.controller';
import TreeListController from '../../treeList/treeList.controller';
import NodeViewController from '../../nodeView/nodeView.controller';
import { treeListDoubleClick, initTreeStateStoring, getTreeToolBarConfig, getTreeListInstance } from '../../treeList/treeList.controller';

class TcManageIndentureController extends TraceableConfigurationController {
    constructor (tcManageIndentureService, dataService, $state, traceableconfigurationdomain, $stateParams, $q, $scope, $location, $timeout, $compile ) {
        super( 'tcManageIndenture', dataService, traceableconfigurationdomain, tcManageIndentureService, $state, $stateParams, $q, $scope, $timeout, $location );
        this.scope = $scope;
        this.state = $state;
        this.$compile = $compile;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.tcManageIndentureService = tcManageIndentureService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.traceableconfigurationdomain = traceableconfigurationdomain;
        this.tcManageIndentureContainer = this.enums.TC_MANAGE_INDENTURE_CONTAINER;
        this.tcManageIndentureGenericName = this.enums.TC_MANAGE_INDENTURE_GENERIC_NAME;
        var self = this;

        //dynamic setting of column width
        this.chartWidth = "col-md-12";
        this.pageWidth = "hide";
        this.showChartView = "true";
        this.nodeMap = {};

        // this.tcIndenturedGridContainer = "tcIndenturedGridContainer";
        this.tcIndenturedGridList = traceableconfigurationdomain.manageIndenturedList.traceableIndenturedTreeView;
        this.tcIndenturedNodeList = traceableconfigurationdomain.manageIndenturedList.traceableIndenturedChartView;

        this.includeBatchData = window.localStorage.getItem('includeBatchData') == "false" ? false : true;
        this.includeInstructions = window.localStorage.getItem('includeInstructions') == "false" ? false : true;
        this.includeTimeCharges = window.localStorage.getItem('includeTimeCharges') == "false" ? false : true;

        this.generateMap(this.tcIndenturedNodeList);
        this.treeListOptions = this.getTreeListGridConfig();
        this.nodeView = new NodeViewController();
        this.showNc = "show";
        if (this.tcIndenturedNodeList) {
            this.ncNodeView(this.showNc);
        }

        $scope.$on( 'tip:logout', () => {
            $log.info( "tcManageIndenture tip:logout" );
            self.removeOrAddListeners( false );
            var doLogout = self.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self.logout( true );
            } else {
                self.springlogout();
            }
        } );
        this.printEvaluateFields = {
            'ca': true,
            'ch': true,
            'ip': true,
            'nc': true,
            'ri': true,
        };

        $scope.$on('OPERATION_CHANGED', function(event, arg) {
            if (self.domain.isShopFloorTc) {
                self.$state.go('app.shopfloorexecution.sfetraceableconfiguration.sfetclist');
            }
        });
    }

    generateMap(nodeData) {
        if (nodeData) {
            if (nodeData.description) {
                let desc = nodeData.description;
                // if (nodeData.description.indexOf('<') > -1) {
                desc = desc.replace(/<\/?[^>]+(>|$)/g, "");
                // }

                this.nodeMap[desc] =  nodeData;
            }
            if (nodeData.children && nodeData.children.length > 0) {
                for (let i = 0;i < nodeData.children.length;i++) {
                    this.generateMap(nodeData.children[i]);
                }
            }
        }
    }

    ncNodeView(value) {
        if (value == "show" && !this.traceableItemsOnly) {
            this.nodeView.nodeViewConfig(this.tcIndenturedNodeList, this.state, true, this);
            //$(".hasNc").css("background-color", "#ff3333");
        } else {
            if (this.tcIndenturedNodeList) {
                this.filterChartViewList(this.tcIndenturedNodeList);
            }
            //$(".hasNc").css("background-color", "steelblue");
        }
        if (value == "show") {
            $(".isNcButOpen").css("background-color", "#ff3333");
            $(".isNcButClosed").css("background-color", "#33ff33");
            $(".isNc").addClass("ncOrgchart");
        }
    }

    filterChartViewList(listData) {
        let temp = angular.copy(listData);
        this.removeFilteredNodes(temp);
        this.nodeView.nodeViewConfig(temp, this.state, true, this.scope);
    }

    removeFilteredNodes(nodes) {
        if (nodes.children) {
            var filtered = nodes.children.filter(record => {
                if (this.traceableItemsOnly) {
                    return record.traceableItem || (this.showNc == "show" && record.ncnumber);
                } else {
                    return this.showNc == "show" || !record.ncnumber;
                }
            });
            nodes.children = filtered;
            if (nodes.children) {
                for (let i = 0; i < nodes.children.length; i++) {
                    this.removeFilteredNodes(nodes.children[i]);
                }
            }
        }
    }

    getTreeListGridConfig() {
        let gridConfig = new TreeListController().getGridDefaultConfig();
        gridConfig['columns'] = this.tcManageIndentureService.getIndentureGridColumns(this.vari[0]);
        gridConfig['height'] = 550;
        gridConfig['bindingOptions'] =  {
            "dataSource": 'vm.results',
        };
        gridConfig['columnChooser'] = {
            "visible":        true,
            "enabled":        true,
            "height":         550,
            "width":          400,
            "mode":           'select',
            "emptyPanelText": 'A place to hide the columns'
        };
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['keyExpr'] = "keyId";
        gridConfig['parentIdExpr'] = "parentId";
        gridConfig['showRowLines'] = true;
        gridConfig['onSelectionChanged'] = (e) => {
            if (e.selectedRowsData[0] && !e.selectedRowsData[0].ncnumber) {
                this.traceableIndenturedListsData(e.selectedRowsData[0]);
                this.traceableconfigurationdomain.manageIndenturedSelectedRow = e.selectedRowsData[0];
            } else if (e.selectedRowsData[0] && e.selectedRowsData[0].ncsn) {
                if (treeListDoubleClick(e)) {
                    let params = {
                        "ncsn": e.selectedRowsData[0].ncsn
                    };
                    state.go('app.nonconformance.ncidentification', params);
                }
            }
        };
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            superOnContentReady(e);
            $log.info('onContentReady', e);
            e.component.selectRowsByIndexes(0);
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info( 'onRowClick', e );
        };
        gridConfig['onRowPrepared'] = (e) => {
            $log.info('onRowPrepared', e);
            if (e.rowType == 'data') {
                if (e.data.ncnumber) {
                    if (e.data.ncStatus && e.data.ncStatus == 'CLS') {
                        e.rowElement.css('background', '#33ff33');
                        e.rowElement.removeClass("dx-row-alt");
                    } else if (e.data.ncStatus && e.data.ncStatus != 'CLS') {
                        e.rowElement.css('background', '#ff3333');
                        e.rowElement.removeClass("dx-row-alt");
                    }
                }
            }
        };
        gridConfig.stateStoring = initTreeStateStoring( this, this.tcManageIndentureContainer, this.tcManageIndentureGenericName );
        gridConfig.onToolbarPreparing = (e) => getTreeToolBarConfig(e,
            this,
            this.tcManageIndentureContainer,
            this.tcManageIndentureGenericName,
            this.gridConfigList,
            this.vari[0]);
        return gridConfig;
    }

    traceableIndenturedListsData(data) {
        let params = [];
        if (data.ulsn) {
            params = {
                "ulsn":         data.ulsn,
                "businessUnit": this.userData.businessUnit
            };
        } else {
            params = {
                "llPartNumber":   data.llPartNumber,
                "llSerialNumber": data.llSerialNumber,
                "lotCode":        data.lotCode,
                "heatCode":       data.heatCode,
                "dateCode":       data.dateCode,
                "businessUnit":   data.businessUnit,
                "workOrder":      data.workOrder,
                "receiverNumber": data.receiverNumber
            };
        }

        this.tcManageIndentureService.getTraceableIndenturedLists(params)
            .then(data1 => {
                if (data1.message) {
                    this.warningMessage = data1.message;
                    angular.element('#warningMessageTcDetail').modal('show');
                } else {
                    this.traceableconfigurationdomain.manageIndenturedListsData = data1;
                    if (data1.serialRelation) {
                        this.getMemoData();
                    } else {
                        this.traceableconfigurationdomain.manageIndenturedMemoText = "";
                        this.scope.$broadcast('tcManageIndentureRowChange');
                    }
                }
            });
    }

    getMemoData() {
        let params = {
            "moduleType":   "SN",
            "rStatus":      "A",
            "mtsn":         this.traceableconfigurationdomain.manageIndenturedListsData.serialRelation.custSnMtsn,
            "businessUnit": this.traceableconfigurationdomain.manageIndenturedListsData.serialRelation.businessUnit
        };
        this.tcManageIndentureService.getMemoText(params)
            .then(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element('#warningMessageTcDetail').modal('show');
                } else {
                    this.traceableconfigurationdomain.manageIndenturedMemoText = data;
                    this.scope.$broadcast('tcManageIndentureRowChange');
                }
            });
    }

    //toggle widths
    toggleCharts() {
        if (this.pageWidth == "hide") {
            this.pageWidth = "col-md-8";
            this.chartWidth = "col-md-4";
        } else {
            this.pageWidth = "hide";
            this.chartWidth = "col-md-12";
        }
    }

    //sets tab width when tab is selected
    openPage() {
        this.pageWidth = "col-md-8";
        this.chartWidth = "col-md-4";
    }

    printTraceableConfigReport(optionSelected) {
        if(!optionSelected) {
            angular.element('#travelerReportOptionModal').modal('show');
            return;
        }
        if (this.disablePrintButton()) {
            return;
        }
        let self = this;
        let params = {
            "traceableIndenturedTreeView": this.tcIndenturedGridList,
            "upperLevelRecord":            this.traceableconfigurationdomain.tcSelectedRow,
            "selectedIndenturedRecord":    this.traceableconfigurationdomain.manageIndenturedSelectedRow,
            "generateCH":                  this.printEvaluateFields.ch,
            "generateCA":                  this.printEvaluateFields.ca,
            "generateIP":                  this.printEvaluateFields.ip,
            "generateNC":                  this.printEvaluateFields.nc,
            "generateRI":                  this.printEvaluateFields.ri,
            "businessUnit":                this.userData.businessUnit,
            "includeBatchData":            this.includeBatchData,
            "includeInstructions":         this.includeInstructions,
            "includeTimeCharges":          this.userData.businessUnitObj.activateTimeCharging == 'T' ? this.includeTimeCharges : false
        };
        this.dataService.traceableConfigurationPrintFunction(params)
            .then(result => {
                var contentDispositionHeader = result.headers('Content-Disposition');
                var fileName = this.extractReportFileNameFromHeader(contentDispositionHeader);
                var file = new Blob([ result.data ], { "type": 'octet/stream' });
                let dllink = document.createElement('a');
                dllink.href = window.URL.createObjectURL(file);
                // fileName = "traceableConfigReports/"+fileName;
                dllink.setAttribute("download", fileName);
                document.body.appendChild(dllink);
                dllink.click();
                document.body.removeChild(dllink);
            });
        // this.dataService.generateCSVForTraceableConfigReport(params).then(result => {
        //     var contentDispositionHeader = result.headers('Content-Disposition');
        //     var fileName = contentDispositionHeader.split(';')[1].trim().split('=')[1].slice(1, -1);
        //     var file = new Blob([ result.data ], { "type": 'text/csv' });
        //     let dllink = document.createElement('a');
        //     dllink.href = window.URL.createObjectURL(file);
        //     // fileName = "traceableConfigReports/"+fileName;
        //     dllink.setAttribute("download", fileName);
        //     document.body.appendChild(dllink);
        //     dllink.click();
        //     document.body.removeChild(dllink);
        // });
    }

    updateLocalStorage() {
        window.localStorage.setItem('includeBatchData', this.includeBatchData);
        window.localStorage.setItem('includeInstructions', this.includeInstructions);
        window.localStorage.setItem('includeTimeCharges', this.includeTimeCharges);
    }

    disablePrintButton() {
        return this.isNullOrEmpty(this.traceableconfigurationdomain.manageIndenturedSelectedRow);
    }

    setCurrentSelectedFromChartView(partNumber) {
        this.traceableconfigurationdomain.manageIndenturedSelectedRow = this.tcIndenturedGridList.find(row => row.partNumber === partNumber);
        if (this.traceableconfigurationdomain.manageIndenturedSelectedRow) {
            this.traceableIndenturedListsData(this.traceableconfigurationdomain.manageIndenturedSelectedRow);
        }
    }

    moveToRelatedScreen(nodeText, moduleName) {
        if (this.nodeMap[nodeText] && !this.domain.isShopFloorTc) {
            let recordSnList = [];
            switch (moduleName) {
                case "NC":
                    recordSnList = this.nodeMap[nodeText].ncList;
                    if (recordSnList.length > 0) {
                        this.generateNcQueryDataAndMove(recordSnList);
                    }
                    break;
                case "RI":
                    recordSnList = this.nodeMap[nodeText].riRecList;
                    if (recordSnList.length > 0) {
                        this.generateRiQueryDataAndMove(recordSnList);
                    }
                    break;
                // case "TI":
                //     recordSnList = this.nodeMap[nodeText].tiList;
                //     if (recordSnList.length > 0) {
                //         this.generateIpQueryDataAndMove(recordSnList);
                //     }
                //     break;
                case "IP":
                    recordSnList = this.nodeMap[nodeText].ipRecList;
                    if (recordSnList.length > 0) {
                        this.generateIpQueryDataAndMove(recordSnList);
                    }
                    break;
                default:
                    break;
            }
        }
    }

    moveToRelatedScreenOnGridClick(recordSn, moduleName) {
        if (recordSn && !this.domain.isShopFloorTc) {
            let recordSnList = [];
            switch (moduleName) {
                case "NC":
                    recordSnList.push({ "ncnumber": recordSn });
                    if (recordSnList.length > 0) {
                        this.generateNcQueryDataAndMove(recordSnList);
                    }
                    break;
                case "RI":
                    recordSnList.push({ "receiverNumber": recordSn });
                    if (recordSnList.length > 0) {
                        this.generateRiQueryDataAndMove(recordSnList);
                    }
                    break;
                // case "TI":
                //     recordSnList = this.nodeMap[nodeText].tiList;
                //     if (recordSnList.length > 0) {
                //         this.generateIpQueryDataAndMove(recordSnList);
                //     }
                //     break;
                case "IP":
                    recordSnList.push({ "ipsn": recordSn });
                    if (recordSnList.length > 0) {
                        this.generateIpQueryDataAndMove(recordSnList);
                    }
                    break;
                default:
                    break;
            }
        }
    }

    generateNcQueryDataAndMove(ncList) {
        let params = {
            "queryType": "NC"
        };
        let cond = {
            "relation":   "AND",
            "conditions": [
                {
                    "columnValue":    115,
                    "operationValue": "10",
                    "criteriaValue":  [ ]
                },
            ]
        };
        cond.conditions[0].criteriaValue = ncList.map(elem => elem.ncnumber);
        params.conditions = JSON.stringify(cond);
        // this.$state.go('app.nonconformance.nclist', { "data": { "params": params } } );
        this.openInNewWindow('app.nonconformance.nclist', params);
    }

    generateRiQueryDataAndMove(riRecList) {
        let params = {
            "queryType": "RI"
        };
        let cond = {
            "relation":   "AND",
            "conditions": [
                {
                    "columnValue":    385,
                    "operationValue": "10",
                    "criteriaValue":  [ ]
                },
            ]
        };
        cond.conditions[0].criteriaValue = riRecList.map(elem => elem.receiverNumber);
        params.conditions = JSON.stringify(cond);
        // this.$state.go('app.receivinginspection.receivinginspectionlist', { "data": { "params": params } } );
        this.openInNewWindow('app.receivinginspection.receivinginspectionlist', params);
    }

    generateIpQueryDataAndMove(ipRecList) {
        let params = {
            "queryType": "IP"
        };
        let cond = {
            "relation":   "AND",
            "conditions": [
                {
                    "columnValue":    532,
                    "operationValue": "10",
                    "criteriaValue":  [ ]
                },
            ]
        };
        cond.conditions[0].criteriaValue = ipRecList.map(elem => elem.ipsn);
        params.conditions = JSON.stringify(cond);
        // this.$state.go('app.ipinspect.ipinspectlist', { "data": { "params": params } } );
        this.openInNewWindow('app.ipinspect.ipinspectlist', params);
    }

    openInNewWindow(state, query) {
        let link = window.location.href;
        let split = link.split("/", 3);
        let clipboardLink = "%http%//%url%/TipQAWeb/views/index.spa.html?state=%state%&query=%query%&module=TC#!/app/transfer";
        clipboardLink = clipboardLink.replace("%http%", split[0]);
        clipboardLink = clipboardLink.replace("%url%", split[2]);
        clipboardLink = clipboardLink.replace("%state%", state);
        clipboardLink = clipboardLink.replace("%query%", encodeURIComponent(JSON.stringify(query)));
        window.open(clipboardLink, "_blank");
    }

    traceableItemsOnlyChanged() {
        if (this.showChartView == "true") {
            this.filterTreeViewForTracebaleItems();
        } else {
            this.ncNodeView(this.showNc);
        }
    }

    filterTreeViewForTracebaleItems() {
        let traceableItemsOnlyFilter = null;
        if ( this.traceableItemsOnly ) {
            traceableItemsOnlyFilter = [
                [ "traceByDateCode", true ],
                "or",
                [ "traceByHeatCode", true ],
                "or",
                [ "traceByLotCode", true ],
                "or",
                [ "traceByReceiverNumber", true ],
                "or",
                [ "traceBySerialNumber", true ],
                "or",
                [ "traceByShelfLife", true ],
                "or",
                [ "traceByTraceCode", true ],
                "or",
                [ "traceByUid", true ],
                "or",
                [ "traceByWorkOrder", true ]
            ];
        }
        let treeList = getTreeListInstance( this.tcManageIndentureContainer );
        treeList.clearFilter();
        if (traceableItemsOnlyFilter) {
            treeList.filter(traceableItemsOnlyFilter);
        }
    }
}

export default TcManageIndentureController;
