import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import * as lodash from 'lodash';
import { showModal } from '../../utils/htmlComponentUtils';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { map } from 'rxjs/operators';
import { DashboardCountRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dashboardCountRequestDTO.model';
import { DashboardQueryDTO } from 'src/sm_client/app/common/dataservice/dto/dashboardQueryDTO.model';
import { DashboardUserTrendDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dashboardUserTrendDeleteRequestDTO.model';
import { DashboardUserTrendInsertRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dashboardUserTrendInsertRequestDTO.model';
import { ModuleSetupRequestDTO } from 'src/sm_client/app/common/dataservice/dto/moduleSetupRequestDTO.model';
import { RefreshDataRequestDTO } from 'src/sm_client/app/common/dataservice/dto/refreshDataRequestDTO.model';
import { ReorderDashboardTrendRequestDTO } from 'src/sm_client/app/common/dataservice/dto/reorderDashboardTrendRequestDTO.model';
import { SaveChartOrdersInGDashboardUserWebRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveChartOrdersInGDashboardUserWebRequestDTO.model';
import { SFSWorkListQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/sFSWorkListQueryRequestDTO.model';
import { SQMDashboardPrefsDTO } from 'src/sm_client/app/common/dataservice/dto/sQMDashboardPrefsDTO.model';
import { SupervisedLoginIdRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supervisedLoginIdRequestDTO.model';
import { SupplierDashboardRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierDashboardRequestDTO.model';
import { WorkOrderSerialsAndStatusRequestDTO } from 'src/sm_client/app/common/dataservice/dto/workOrderSerialsAndStatusRequestDTO.model';
import { TipSharedService } from '../../sharedTools/tipSharedService.service';
import { Enums } from 'src/sm_client/app/components/common/enums-angular';

@Injectable({
    providedIn: 'root'
})

export class DashboardService {
    dashboardGridData: any[];
    enums: Enums;
    router: Router;
    
    protected convertStateToRoute(state: string): string {
        if (!state) {
            return '/app/dashboard'; // Default fallback
        }
        
        // Convert common dashboard states
        const stateMap: { [key: string]: string } = {
            'app.dashboard': '/app/dashboard',
            'app.dashboard.worklist': '/app/dashboard/worklist',
            'app.dashboard.trends': '/app/dashboard/trends',
            'app.dashboard.supplier': '/app/dashboard/supplier'
        };
        
        // Return mapped route or convert dots to slashes as fallback
        return stateMap[state] || state.replace('app.', '/app/').replace(/\./g, '/');
    }
    
    constructor(private tipSharedService: TipSharedService, private angularDataService: AngularDataService, router: Router) {
        this.enums = new Enums();
        this.router = router;
    }

    getSupplierDashboard(params: SupplierDashboardRequestDTO) {
        return this.angularDataService.getSupplierDashboard(params).pipe(
            map(response => response.body)
        )
    }

    getData(params: SFSWorkListQueryRequestDTO) {
        console.log("dashboard svc called");
        return this.angularDataService.dashboardGet(params).pipe(
            map(response => response.body)
        );
    }

    getSerials(params: WorkOrderSerialsAndStatusRequestDTO) {
        console.log("getSerials svc called");
        return this.angularDataService.getDashboardSerials(params).pipe(
            map(response => response.body)
        );
    }

    getDashboardPreferences(params: DashboardQueryDTO) {
        return this.angularDataService.getDashboardPreferences(params).pipe(
            map(response => response.body)
        );
    }

    updateDashboardPrefs(params: SQMDashboardPrefsDTO) {
        return this.angularDataService.updateDashboardPrefs(params).pipe(
            map(response => response.body)
        );
    }

    getDataForDashboardQuery(params) {
        return this.angularDataService.getDataForDashboardQuery(params).pipe(
            map(response => response.body)
        );
    }

    loadCharts(params: DashboardQueryDTO) {
        console.log("dashboardsvc:: loadcharts:: ", params);
        return this.angularDataService.loadCharts(params);
    }

    deleteChart(params: DashboardQueryDTO) {
        return this.angularDataService.deleteChart(params); // TODO: check
    }

    getActionCountData(params: DashboardCountRequestDTO) {
        return this.angularDataService.getActionCountData(params).pipe(
            map(response => response.body)
        );
    }

    getDataForDashboardChart(params: DashboardQueryDTO, hideLoadPanel?: boolean) {
        return this.angularDataService.getDataForDashboardChart(params, hideLoadPanel).pipe(
            map(response => response.body)
        );
    }

    getAllChartsForUserType(params: DashboardQueryDTO) {
        return this.angularDataService.getAllChartsForUserType(params);
    }

    getDashboardPreferencesForUserType(params: DashboardQueryDTO) {
        return this.angularDataService.getDashboardPreferencesForUserType(params).pipe(
            map(response => response.body)
        );
    }

    assignChartToDashboard(params: DashboardQueryDTO) {
        return this.angularDataService.assignChartToDashboard(params).pipe(
            map(response => response.body)
        );
    }

    addChartToDashboard(params: DashboardQueryDTO) {
        return this.angularDataService.addChartToDashboard(params).pipe(
            map(response => response.body)
        );
    }

    removeChartFromDashboard(params: DashboardQueryDTO) {
        return this.angularDataService.removeChartFromDashboard(params).pipe(
            map(response => response.body)
        );
    }

    getAllCharts(params) {
        return this.angularDataService.getAllCharts(params).pipe(
            map(response => response.body)
        );
    }

    getDrillDownData(params: DashboardQueryDTO) {
        return this.angularDataService.getDrillDownData(params).pipe(
            map(response => response.body)
        );
    }

    getSupervisedLoginIdList(params: SupervisedLoginIdRequestDTO) {
        return this.angularDataService.getSupervisedLoginIdList(params).pipe(
            map(response => response.body)
        );
    }

    navigateToScreen(self, businessUnit, navigateToState, params) {
        let menuAccessMap = lodash.get(self.userData, 'menuAccessMap');
        let menuItem = lodash.get(params, 'menuAccessMap');
        let haveAccessPermission = this.checkNavigatePermissionToState(self, menuAccessMap, menuItem);
        if (businessUnit === self.userData.businessUnit && haveAccessPermission) {
            this.router.navigate([this.convertStateToRoute(navigateToState)], { queryParams: { "data": { "params": params } } });
        } else if (businessUnit === self.userData.businessUnit && !haveAccessPermission) {
            self.warningMessage = self.vari[0].NO_ACCESS;
            // angular.element('#warningMess').modal('show');
            showModal('#warningMess');
            return;
        } else {
            this.emitChangeBusinessUnitTo(self, businessUnit, navigateToState, params);
        }
    }

    emitChangeBusinessUnitTo(self, toBusinessUnit, navigateToState, params) {
        self.tipSharedService.appDomain.dispatchEvent("CHANGE_BUSINESS_UNIT_TO", {
            "toBusinessUnit":          toBusinessUnit,
            "navigateToState":         navigateToState,
            "navigateWithStateParams": { "data": { "params": params } }
        });
    }

    checkNavigatePermissionToState(self, menuAccessMap, menuItem) {
        return (!self.isNullOrEmpty(menuAccessMap) && !self.isNullOrEmpty(menuItem)
            && menuAccessMap[menuItem] && menuAccessMap[menuItem].accessType !== 'N');
    }

    getApprovalGroupAndApprovalDescColumns(self) {
        let lang = self.vari[0];
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'approvalGroup',
                "caption":   lang.APPROVAL_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'groupName',
                "caption":   lang.DESCRIPTION
            }
        ];
        return columns;
    }

    getActionCountGridColumns(self) {
        var lang = self.vari[0];
        let thisSvc = this;
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'loginid',
                "caption":   lang.LOGIN_ID
            },
            {
                "alignment": 'center',
                "dataField": 'name',
                "caption":   lang.NAME
            },
            {
                "alignment":    'center',
                "dataField":    'workOrderCount',
                "caption":      lang.WORK_ORDER,
                "cellTemplate": (container, options) => {
                    container.append(options.data.workOrderCount);
                    if (options.data.workOrderCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                let navigateToState = 'app.workinstruction.workinstructionquery';
                                options.data.menuAccessMap = 'SFEfrmSfeWorkInstructions822';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, options.data);
                                // self.onWorkOrderClick(options.data);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'ncAssignedCount',
                "caption":      lang.NC_ASSIGNED,
                "cellTemplate": (container, options) => {
                    container.append(options.data.ncAssignedCount);
                    if (options.data.ncAssignedCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                //Do something with options.data;
                                let params = {
                                    "queryType": "NC"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    119,
                                            "operationValue": "1",
                                            "criteriaValue":  [ options.data.loginid ]
                                        },
                                        {
                                            "columnValue":    132,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "VD" ]
                                        },
                                        {
                                            "columnValue":    132,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "CLS" ]
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                let navigateToState = 'app.nonconformance.nclist';
                                params["menuAccessMap"] = 'NCfrmNcProcess65';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'ncApprCount',
                "caption":      lang.NC_APPR,
                "cellTemplate": (container, options) => {
                    container.append(options.data.ncApprCount);
                    if (options.data.ncApprCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                //Do something with options.data;
                                let params = {
                                    "queryType": "NC"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    229,
                                            "operationValue": "1",
                                            "criteriaValue":  [ options.data.loginid ]
                                        },
                                        {
                                            "columnValue":    132,
                                            "operationValue": "1",
                                            "criteriaValue":  [ "WA" ]
                                        },
                                        {
                                            "columnValue":    133,
                                            "operationValue": "35"
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                let navigateToState = 'app.nonconformance.nclist';
                                params["menuAccessMap"] = 'NCfrmNcProcess65';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'ncTaskCount',
                "caption":      lang.NC_TASKS,
                "cellTemplate": (container, options) => {
                    container.append(options.data.ncTaskCount);
                    if (options.data.ncTaskCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                //Do something with options.data;
                                let params = {
                                    "queryType": "NC"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    840,
                                            "operationValue": "1",
                                            "criteriaValue":  [ options.data.loginid ]
                                        },
                                        {
                                            "columnValue":    132,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "VD" ]
                                        },
                                        {
                                            "columnValue":    132,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "CLS" ]
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                let navigateToState = 'app.nonconformance.nclist';
                                params["menuAccessMap"] = 'NCfrmNcProcess65';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'caAssignedCount',
                "caption":      lang.CA_ASSIGNED,
                "cellTemplate": (container, options) => {
                    container.append(options.data.caAssignedCount);
                    if (options.data.caAssignedCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                //Do something with options.data;
                                let params = {
                                    "queryType": "CA"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    144,
                                            "operationValue": "1",
                                            "criteriaValue":  [ options.data.loginid ]
                                        },
                                        {
                                            "columnValue":    497,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "VD" ]
                                        },
                                        {
                                            "columnValue":    497,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "CLS" ]
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                let navigateToState = 'app.correctiveaction.calist';
                                params["menuAccessMap"] = 'CAfrmCaProcess1';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'caApprCount',
                "caption":      lang.CA_APPR,
                "cellTemplate": (container, options) => {
                    container.append(options.data.caApprCount);
                    if (options.data.caApprCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                //Do something with options.data;
                                let params = {
                                    "queryType": "CA"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    77,
                                            "operationValue": "1",
                                            "criteriaValue":  [ options.data.loginid ]
                                        },
                                        {
                                            "columnValue":    81,
                                            "operationValue": "1",
                                            "criteriaValue":  [ "WA" ]
                                        },
                                        {
                                            "columnValue":    297,
                                            "operationValue": "5"
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                let navigateToState = 'app.correctiveaction.calist';
                                params["menuAccessMap"] = 'CAfrmCaProcess1';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'caTaskCount',
                "caption":      lang.CA_TASKS,
                "cellTemplate": (container, options) => {
                    container.append(options.data.caTaskCount);
                    if (options.data.caTaskCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                //Do something with options.data;
                                let params = {
                                    "queryType": "CA"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    841,
                                            "operationValue": "1",
                                            "criteriaValue":  [ options.data.loginid ]
                                        },
                                        {
                                            "columnValue":    497,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "VD" ]
                                        },
                                        {
                                            "columnValue":    497,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "CLS" ]
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                let navigateToState = 'app.correctiveaction.calist';
                                params["menuAccessMap"] = 'CAfrmCaProcess1';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'chAssignedCount',
                "caption":      lang.CH_ASSIGNED,
                "cellTemplate": (container, options) => {
                    container.append(options.data.chAssignedCount);
                    if (options.data.chAssignedCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                //Do something with options.data;
                                let params = {
                                    "queryType": "CH"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    652,
                                            "operationValue": "1",
                                            "criteriaValue":  [ options.data.loginid ]
                                        },
                                        {
                                            "columnValue":    440,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "VD" ]
                                        },
                                        {
                                            "columnValue":    440,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "CLS" ]
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                let navigateToState = 'app.complainthandling.chlist';
                                params["menuAccessMap"] = 'CHfrmChProcess502';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'chApprCount',
                "caption":      lang.CH_APPR,
                "cellTemplate": (container, options) => {
                    container.append(options.data.chApprCount);
                    if (options.data.chApprCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                //Do something with options.data;
                                let params = {
                                    "queryType": "CH"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    958,
                                            "operationValue": "1",
                                            "criteriaValue":  [ options.data.loginid ]
                                        },
                                        {
                                            "columnValue":    440,
                                            "operationValue": "1",
                                            "criteriaValue":  [ "WA" ]
                                        },
                                        {
                                            "columnValue":    508,
                                            "operationValue": "5"
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                let navigateToState = 'app.complainthandling.chlist';
                                params["menuAccessMap"] = 'CHfrmChProcess502';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'amCount',
                "caption":      lang.AM_ABBR,
                "cellTemplate": (container, options) => {
                    container.append(options.data.amCount);
                    if (options.data.amCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click",() => {
                                //Do something with options.data;
                                let params = {
                                    "queryType": "AM"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    33,
                                            "operationValue": "1",
                                            "criteriaValue":  [ options.data.loginid ]
                                        },
                                        {
                                            "columnValue":    26,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "C" ]
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                let navigateToState = 'app.auditprocess.auditlist';
                                params["menuAccessMap"] = 'AMfrmAMAudit384';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'dmAssignedCount',
                "caption":      lang.DM_ASSIGNED,
                "cellTemplate": (container, options) => {
                    container.append(options.data.dmAssignedCount);
                    if (options.data.dmAssignedCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                //Do something with options.data;
                                let params = {
                                    "queryType": "DM"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    393,
                                            "operationValue": "1",
                                            "criteriaValue":  [ options.data.loginid ]
                                        },
                                        {
                                            "columnValue":    424,
                                            "operationValue": "262",
                                            "criteriaValue":  [ "WE", "WA", "WR"  ]
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                params["isFromDashboard"] = true;
                                let navigateToState = 'app.documentmanagement.dmprocess.dmlist';
                                params["menuAccessMap"] = 'DMfrmDmProcess646';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'dmApprCount',
                "caption":      lang.DM_APPR,
                "cellTemplate": (container, options) => {
                    container.append(options.data.dmApprCount);
                    if (options.data.dmApprCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                //Do something with options.data;
                                let params = {
                                    "queryType": "DM"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    422,
                                            "operationValue": "1",
                                            "criteriaValue":  [ options.data.loginid ]
                                        },
                                        {
                                            "columnValue":    424,
                                            "operationValue": "1",
                                            "criteriaValue":  [ "WA" ]
                                        },
                                        {
                                            "columnValue":    425,
                                            "operationValue": "5"
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                let navigateToState = 'app.documentmanagement.dmprocess.dmlist';
                                params["menuAccessMap"] = 'DMfrmDmProcess646';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'dmTaskCount',
                "caption":      lang.DM_TASKS,
                "cellTemplate": (container, options) => {
                    container.append(options.data.dmTaskCount);
                    if (options.data.dmTaskCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                //Do something with options.data;
                                let params = {
                                    "queryType": "DM"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    1006,
                                            "operationValue": "1",
                                            "criteriaValue":  [ options.data.loginid ]
                                        },
                                        {
                                            "columnValue":    424,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "VD" ]
                                        },
                                        {
                                            "columnValue":    424,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "CLS" ]
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                let navigateToState = 'app.documentmanagement.dmprocess.dmlist';
                                params["menuAccessMap"] = 'DMfrmDmProcess646';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'manufacturingPlanCount',
                "caption":      lang.MANUFACTURING_PLAN,
                "cellTemplate": (container, options) => {
                    container.append(options.data.manufacturingPlanCount);
                    if (options.data.manufacturingPlanCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                //Do something with options.data;
                                let params = {
                                    "queryType": "dashboard"
                                };
                                let navigateToState = 'app.masterdata.mdmanufacturingplan.mdmanufacturingplanlist';
                                params["menuAccessMap"] = 'SFEfrmManufacturingPlan822';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'apqAssignedCount',
                "caption":      lang.APQ_ASSIGNED,
                "cellTemplate": (container, options) => {
                    container.append(options.data.apqAssignedCount);
                    if (options.data.apqAssignedCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                let params = {
                                    "queryType": "APQ"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    950,
                                            "operationValue": "31",
                                            "criteriaValue":  [ options.data.loginid ]
                                        },
                                        {
                                            "columnValue":    910,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "VD" ]
                                        },
                                        {
                                            "columnValue":    910,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "CLS" ]
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                let navigateToState = 'app.advproductquality.apqlist';
                                params["menuAccessMap"] = 'APQfrmApqProcess1075';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },

            {
                "alignment":    'center',
                "dataField":    'apqApprCount',
                "caption":      lang.APQ_APPR,
                "cellTemplate": (container, options) => {
                    container.append(options.data.apqApprCount);
                    if (options.data.apqApprCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                let params = {
                                    "queryType": "APQ"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    1255,
                                            "operationValue": "1",
                                            "criteriaValue":  [ options.data.loginid ]
                                        },
                                        {
                                            "columnValue":    910,
                                            "operationValue": "1",
                                            "criteriaValue":  [ "WA" ]
                                        },
                                        {
                                            "columnValue":    945,
                                            "operationValue": "5"
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                let navigateToState = 'app.advproductquality.apqlist';
                                params["menuAccessMap"] = 'APQfrmApqProcess1075';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'apqTaskCount',
                "caption":      lang.APQ_TASKS,
                "cellTemplate": (container, options) => {
                    container.append(options.data.apqTaskCount);
                    if (options.data.apqTaskCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                let params = {
                                    "queryType": "APQ"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    955,
                                            "operationValue": "31",
                                            "criteriaValue":  [ options.data.loginid ]
                                        },
                                        {
                                            "columnValue":    910,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "VD" ]
                                        },
                                        {
                                            "columnValue":    910,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "CLS" ]
                                        },
                                        {
                                            "columnValue":    1032,
                                            "operationValue": "5"
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                let navigateToState = 'app.advproductquality.apqlist';
                                params["menuAccessMap"] = 'APQfrmApqProcess1075';
                                params["taskPlanQuery"] = true;
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'rskAssignedCount',
                "caption":      lang.RSK_ASSIGNED,
                "cellTemplate": (container, options) => {
                    container.append(options.data.rskAssignedCount);
                    if (options.data.rskAssignedCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                let params = {
                                    "queryType": "RSK"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    1176,
                                            "operationValue": "31",
                                            "criteriaValue":  [ options.data.loginid ]
                                        },
                                        {
                                            "columnValue":    1187,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "VD" ]
                                        },
                                        {
                                            "columnValue":    1187,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "CLS" ]
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                let navigateToState = 'app.riskmanagement.rskList';
                                params["menuAccessMap"] = 'RSKfrmRskProcess1114';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'rskApprCount',
                "caption":      lang.RSK_APPR,
                "cellTemplate": (container, options) => {
                    container.append(options.data.rskApprCount);
                    if (options.data.rskApprCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                let params = {
                                    "queryType": "RSK"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    1176,
                                            "operationValue": "1",
                                            "criteriaValue":  [ options.data.loginid ]
                                        },
                                        {
                                            "columnValue":    1187,
                                            "operationValue": "1",
                                            "criteriaValue":  [ "WA" ]
                                        },
                                        {
                                            "columnValue":    1241,
                                            "operationValue": "5"
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                let navigateToState = 'app.riskmanagement.rskList';
                                params["menuAccessMap"] = 'RSKfrmRskProcess1114';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'rskTaskCount',
                "caption":      lang.RSK_TASKS,
                "cellTemplate": (container, options) => {
                    container.append(options.data.rskTaskCount);
                    if (options.data.rskTaskCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                let params = {
                                    "queryType": "RSK"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    1215,
                                            "operationValue": "31",
                                            "criteriaValue":  [ options.data.loginid ]
                                        },
                                        {
                                            "columnValue":    1187,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "VD" ]
                                        },
                                        {
                                            "columnValue":    1187,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "CLS" ]
                                        },
                                        {
                                            "columnValue":    1221,
                                            "operationValue": "110"
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                let navigateToState = 'app.riskmanagement.rskList';
                                params["menuAccessMap"] = 'RSKfrmRskProcess1114';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'fmeAssignedCount',
                "caption":      lang.FME_ASSIGNED,
                "cellTemplate": (container, options) => {
                    container.append(options.data.fmeAssignedCount);
                    if (options.data.fmeAssignedCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                let params = {
                                    "queryType": "FME"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    1101,
                                            "operationValue": "31",
                                            "criteriaValue":  [ options.data.loginid ]
                                        },
                                        {
                                            "columnValue":    1112,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "VD" ]
                                        },
                                        {
                                            "columnValue":    1112,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "CLS" ]
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                let navigateToState = 'app.failuremodeeffects.fmelist';
                                params["menuAccessMap"] = 'FMEfrmFmeProcess1098';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'fmeApprCount',
                "caption":      lang.FME_APPR,
                "cellTemplate": (container, options) => {
                    container.append(options.data.fmeApprCount);
                    if (options.data.fmeApprCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                let params = {
                                    "queryType": "FME"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    1256,
                                            "operationValue": "1",
                                            "criteriaValue":  [ options.data.loginid ]
                                        },
                                        {
                                            "columnValue":    1112,
                                            "operationValue": "1",
                                            "criteriaValue":  [ "WA" ]
                                        },
                                        {
                                            "columnValue":    1166,
                                            "operationValue": "5"
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                let navigateToState = 'app.failuremodeeffects.fmelist';
                                params["menuAccessMap"] = 'FMEfrmFmeProcess1098';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'fmeTaskCount',
                "caption":      lang.FME_TASKS,
                "cellTemplate": (container, options) => {
                    container.append(options.data.fmeTaskCount);
                    if (options.data.fmeTaskCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                let params = {
                                    "queryType": "FME"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    1140,
                                            "operationValue": "31",
                                            "criteriaValue":  [ options.data.loginid ]
                                        },
                                        {
                                            "columnValue":    1112,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "VD" ]
                                        },
                                        {
                                            "columnValue":    1112,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "CLS" ]
                                        },
                                        {
                                            "columnValue":    1146,
                                            "operationValue": "110"
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                let navigateToState = 'app.failuremodeeffects.fmelist';
                                params["menuAccessMap"] = 'FMEfrmFmeProcess1098';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'cmAssignedCount',
                "caption":      lang.CM_ASSIGNED,
                "cellTemplate": (container, options) => {
                    container.append(options.data.cmAssignedCount);
                    if (options.data.cmAssignedCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                let params = {
                                    "queryType": "CM"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    1314,
                                            "operationValue": "31",
                                            "criteriaValue":  [ options.data.loginid ]
                                        },
                                        {
                                            "columnValue":    1264,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "VD" ]
                                        },
                                        {
                                            "columnValue":    1264,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "CLS" ]
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                let navigateToState = 'app.changemanagement.cmlist';
                                params["menuAccessMap"] = 'CMfrmCmProcess1130';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },

            {
                "alignment":    'center',
                "dataField":    'cmApprCount',
                "caption":      lang.CM_APPR,
                "cellTemplate": (container, options) => {
                    container.append(options.data.cmApprCount);
                    if (options.data.cmApprCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                let params = {
                                    "queryType": "CM"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    1319,
                                            "operationValue": "1",
                                            "criteriaValue":  [ options.data.loginid ]
                                        },
                                        {
                                            "columnValue":    1264,
                                            "operationValue": "1",
                                            "criteriaValue":  [ "WA" ]
                                        },
                                        {
                                            "columnValue":    1294,
                                            "operationValue": "5"
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                let navigateToState = 'app.changemanagement.cmlist';
                                params["menuAccessMap"] = 'CMfrmCmProcess1130';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'cmTaskCount',
                "caption":      lang.CM_TASKS,
                "cellTemplate": (container, options) => {
                    container.append(options.data.cmTaskCount);
                    if (options.data.cmTaskCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                let params = {
                                    "queryType": "CM"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    1316,
                                            "operationValue": "31",
                                            "criteriaValue":  [ options.data.loginid ]
                                        },
                                        {
                                            "columnValue":    1264,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "VD" ]
                                        },
                                        {
                                            "columnValue":    1264,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "CLS" ]
                                        },
                                        {
                                            "columnValue":    1320,
                                            "operationValue": "5"
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                let navigateToState = 'app.changemanagement.cmlist';
                                params["menuAccessMap"] = 'CMfrmCmProcess1130';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'sfeActionItemCount',
                "caption":      lang.SFE_ACTION_ITEM,
                "cellTemplate": (container, options) => {
                    container.append(options.data.sfeActionItemCount);
                    if (options.data.sfeActionItemCount > 0 && self.userData.moduleId == this.enums.MODULE_NAME.SFE) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                let params = {
                                    "loginId":           options.data.loginid,
                                    "isActionItemQuery": true,
                                    "isFromDashboard":   true,
                                    "QEChoice":          "NO_COND"
                                };
                                let navigateToState = 'app.shopfloorexecution.sfelist';
                                params["menuAccessMap"] = 'SFEfrmSfeProcess822';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    getActionCountGridColumnsAppr(self) {
        var lang = self.vari[0];
        let thisSvc = this;
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'groupName',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'approvalGroup',
                "caption":   lang.APPROVAL_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment":    'center',
                "dataField":    'workOrderCount',
                "caption":      lang.WORK_ORDER,
                "cellTemplate": (container, options) => {
                    container.append(options.data.workOrderCount);
                    if (options.data.workOrderCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                let navigateToState = 'app.workinstruction.workinstructionquery';
                                options.data.menuAccessMap = 'SFEfrmSfeWorkInstructions822';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, options.data);
                                // self.onWorkOrderClick(options.data);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'ncAssignedCount',
                "caption":      lang.NC_ASSIGNED,
                "cellTemplate": (container, options) => {
                    container.append(options.data.ncAssignedCount);
                    if (options.data.ncAssignedCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                //Do something with options.data;
                                let params = {
                                    "queryType": "NC"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    119,
                                            "operationValue": "1",
                                            "criteriaValue":  [ options.data.approvalGroup ]
                                        },
                                        {
                                            "columnValue":    132,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "VD" ]
                                        },
                                        {
                                            "columnValue":    132,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "CLS" ]
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                let navigateToState = 'app.nonconformance.nclist';
                                params["menuAccessMap"] = 'NCfrmNcProcess65';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'ncApprCount',
                "caption":      lang.NC_APPR,
                "cellTemplate": (container, options) => {
                    container.append(options.data.ncApprCount);
                    if (options.data.ncApprCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                //Do something with options.data;
                                let params = {
                                    "queryType": "NC"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    229,
                                            "operationValue": "1",
                                            "criteriaValue":  [ options.data.approvalGroup ]
                                        },
                                        {
                                            "columnValue":    132,
                                            "operationValue": "1",
                                            "criteriaValue":  [ "WA" ]
                                        },
                                        {
                                            "columnValue":    133,
                                            "operationValue": "35"
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                let navigateToState = 'app.nonconformance.nclist';
                                params["menuAccessMap"] = 'NCfrmNcProcess65';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'ncTaskCount',
                "caption":      lang.NC_TASKS,
                "cellTemplate": (container, options) => {
                    container.append(options.data.ncTaskCount);
                    if (options.data.ncTaskCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                //Do something with options.data;
                                let params = {
                                    "queryType": "NC"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    840,
                                            "operationValue": "1",
                                            "criteriaValue":  [ options.data.approvalGroup ]
                                        },
                                        {
                                            "columnValue":    132,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "VD" ]
                                        },
                                        {
                                            "columnValue":    132,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "CLS" ]
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                let navigateToState = 'app.nonconformance.nclist';
                                params["menuAccessMap"] = 'NCfrmNcProcess65';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'caAssignedCount',
                "caption":      lang.CA_ASSIGNED,
                "cellTemplate": (container, options) => {
                    container.append(options.data.caAssignedCount);
                    if (options.data.caAssignedCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                //Do something with options.data;
                                let params = {
                                    "queryType": "CA"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    144,
                                            "operationValue": "1",
                                            "criteriaValue":  [ options.data.approvalGroup ]
                                        },
                                        {
                                            "columnValue":    497,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "VD" ]
                                        },
                                        {
                                            "columnValue":    497,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "CLS" ]
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                let navigateToState = 'app.correctiveaction.calist';
                                params["menuAccessMap"] = 'CAfrmCaProcess1';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'caApprCount',
                "caption":      lang.CA_APPR,
                "cellTemplate": (container, options) => {
                    container.append(options.data.caApprCount);
                    if (options.data.caApprCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                //Do something with options.data;
                                let params = {
                                    "queryType": "CA"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    77,
                                            "operationValue": "1",
                                            "criteriaValue":  [ options.data.approvalGroup ]
                                        },
                                        {
                                            "columnValue":    81,
                                            "operationValue": "1",
                                            "criteriaValue":  [ "WA" ]
                                        },
                                        {
                                            "columnValue":    297,
                                            "operationValue": "5"
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                let navigateToState = 'app.correctiveaction.calist';
                                params["menuAccessMap"] = 'CAfrmCaProcess1';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'caTaskCount',
                "caption":      lang.CA_TASKS,
                "cellTemplate": (container, options) => {
                    container.append(options.data.caTaskCount);
                    if (options.data.caTaskCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                //Do something with options.data;
                                let params = {
                                    "queryType": "CA"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    841,
                                            "operationValue": "1",
                                            "criteriaValue":  [ options.data.approvalGroup ]
                                        },
                                        {
                                            "columnValue":    497,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "VD" ]
                                        },
                                        {
                                            "columnValue":    497,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "CLS" ]
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                let navigateToState = 'app.correctiveaction.calist';
                                params["menuAccessMap"] = 'CAfrmCaProcess1';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'chAssignedCount',
                "caption":      lang.CH_ASSIGNED,
                "cellTemplate": (container, options) => {
                    container.append(options.data.chAssignedCount);
                    if (options.data.chAssignedCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                //Do something with options.data;
                                let params = {
                                    "queryType": "CH"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    652,
                                            "operationValue": "1",
                                            "criteriaValue":  [ options.data.approvalGroup ]
                                        },
                                        {
                                            "columnValue":    440,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "VD" ]
                                        },
                                        {
                                            "columnValue":    440,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "CLS" ]
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                let navigateToState = 'app.complainthandling.chlist';
                                params["menuAccessMap"] = 'CHfrmChProcess502';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'chApprCount',
                "caption":      lang.CH_APPR,
                "cellTemplate": (container, options) => {
                    container.append(options.data.chApprCount);
                    if (options.data.chApprCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                //Do something with options.data;
                                let params = {
                                    "queryType": "CH"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    958,
                                            "operationValue": "1",
                                            "criteriaValue":  [ options.data.approvalGroup ]
                                        },
                                        {
                                            "columnValue":    440,
                                            "operationValue": "1",
                                            "criteriaValue":  [ "WA" ]
                                        },
                                        {
                                            "columnValue":    508,
                                            "operationValue": "5"
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                let navigateToState = 'app.complainthandling.chlist';
                                params["menuAccessMap"] = 'CHfrmChProcess502';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'amCount',
                "caption":      lang.AM_ABBR,
                "cellTemplate": (container, options) => {
                    container.append(options.data.amCount);
                    if (options.data.amCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                //Do something with options.data;
                                let params = {
                                    "queryType": "AM"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    33,
                                            "operationValue": "1",
                                            "criteriaValue":  [ options.data.approvalGroup ]
                                        },
                                        {
                                            "columnValue":    26,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "C" ]
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                let navigateToState = 'app.auditprocess.auditlist';
                                params["menuAccessMap"] = 'AMfrmAMAudit384';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'dmAssignedCount',
                "caption":      lang.DM_ASSIGNED,
                "cellTemplate": (container, options) => {
                    container.append(options.data.dmAssignedCount);
                    if (options.data.dmAssignedCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                //Do something with options.data;
                                let params = {
                                    "queryType": "DM"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    393,
                                            "operationValue": "1",
                                            "criteriaValue":  [ options.data.approvalGroup ]
                                        },
                                        {
                                            "columnValue":    424,
                                            "operationValue": "262",
                                            "criteriaValue":  [ "WE", "WA", "WR"  ]
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                let navigateToState = 'app.documentmanagement.dmprocess.dmlist';
                                params["menuAccessMap"] = 'DMfrmDmProcess646';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'dmApprCount',
                "caption":      lang.DM_APPR,
                "cellTemplate": (container, options) => {
                    container.append(options.data.dmApprCount);
                    if (options.data.dmApprCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                //Do something with options.data;
                                let params = {
                                    "queryType": "DM"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    422,
                                            "operationValue": "1",
                                            "criteriaValue":  [ options.data.approvalGroup ]
                                        },
                                        {
                                            "columnValue":    424,
                                            "operationValue": "1",
                                            "criteriaValue":  [ "WA" ]
                                        },
                                        {
                                            "columnValue":    425,
                                            "operationValue": "5"
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                let navigateToState = 'app.documentmanagement.dmprocess.dmlist';
                                params["menuAccessMap"] = 'DMfrmDmProcess646';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'dmTaskCount',
                "caption":      lang.DM_TASKS,
                "cellTemplate": (container, options) => {
                    container.append(options.data.dmTaskCount);
                    if (options.data.dmTaskCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                //Do something with options.data;
                                let params = {
                                    "queryType": "DM"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    1006,
                                            "operationValue": "1",
                                            "criteriaValue":  [ options.data.approvalGroup ]
                                        },
                                        {
                                            "columnValue":    424,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "VD" ]
                                        },
                                        {
                                            "columnValue":    424,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "CLS" ]
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                let navigateToState = 'app.documentmanagement.dmprocess.dmlist';
                                params["menuAccessMap"] = 'DMfrmDmProcess646';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'ipCriteriaCount',
                "caption":   lang.IP_CRITERIA
            },
            {
                "alignment": 'center',
                "dataField": 'ipCommCritCount',
                "caption":   lang.IP_COMM_CRIT
            },
            {
                "alignment": 'center',
                "dataField": 'riCriteriaCount',
                "caption":   lang.RI_CRITERIA
            },
            {
                "alignment": 'center',
                "dataField": 'riCommCritCount',
                "caption":   lang.RI_COMM_CRIT
            },
            {
                "alignment":    'center',
                "dataField":    'manufacturingPlanCount',
                "caption":      lang.MANUFACTURING_PLAN,
                "cellTemplate": (container, options) => {
                    container.append(options.data.manufacturingPlanCount);
                    if (options.data.manufacturingPlanCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                //Do something with options.data;
                                let params = {
                                    "queryType": "dashboard"
                                };
                                let navigateToState = 'app.masterdata.mdmanufacturingplan.mdmanufacturingplanlist';
                                params["menuAccessMap"] = 'SFEfrmManufacturingPlan822';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'apqAssignedCount',
                "caption":      lang.APQ_ASSIGNED,
                "cellTemplate": (container, options) => {
                    container.append(options.data.apqAssignedCount);
                    if (options.data.apqAssignedCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                let params = {
                                    "queryType": "APQ"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    950,
                                            "operationValue": "31",
                                            "criteriaValue":  [ options.data.approvalGroup ]
                                        },
                                        {
                                            "columnValue":    910,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "VD" ]
                                        },
                                        {
                                            "columnValue":    910,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "CLS" ]
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                let navigateToState = 'app.advproductquality.apqlist';
                                params["menuAccessMap"] = 'APQfrmApqProcess1075';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'apqApprCount',
                "caption":      lang.APQ_APPR,
                "cellTemplate": (container, options) => {
                    container.append(options.data.apqApprCount);
                    if (options.data.apqApprCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                let params = {
                                    "queryType": "APQ"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    1255,
                                            "operationValue": "1",
                                            "criteriaValue":  [ options.data.approvalGroup ]
                                        },
                                        {
                                            "columnValue":    910,
                                            "operationValue": "1",
                                            "criteriaValue":  [ "WA" ]
                                        },
                                        {
                                            "columnValue":    945,
                                            "operationValue": "5"
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                let navigateToState = 'app.advproductquality.apqlist';
                                params["menuAccessMap"] = 'APQfrmApqProcess1075';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'apqTaskCount',
                "caption":      lang.APQ_TASKS,
                "cellTemplate": (container, options) => {
                    container.append(options.data.apqTaskCount);
                    if (options.data.apqTaskCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                let params = {
                                    "queryType": "APQ"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    955,
                                            "operationValue": "31",
                                            "criteriaValue":  [ options.data.approvalGroup ]
                                        },
                                        {
                                            "columnValue":    910,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "VD" ]
                                        },
                                        {
                                            "columnValue":    910,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "CLS" ]
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                let navigateToState = 'app.advproductquality.apqlist';
                                params["menuAccessMap"] = 'APQfrmApqProcess1075';
                                params["taskPlanQuery"] = true;
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'rskAssignedCount',
                "caption":      lang.RSK_ASSIGNED,
                "cellTemplate": (container, options) => {
                    container.append(options.data.rskAssignedCount);
                    if (options.data.rskAssignedCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                let params = {
                                    "queryType": "RSK"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    1176,
                                            "operationValue": "31",
                                            "criteriaValue":  [ options.data.approvalGroup ]
                                        },
                                        {
                                            "columnValue":    1187,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "VD" ]
                                        },
                                        {
                                            "columnValue":    1187,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "CLS" ]
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                let navigateToState = 'app.riskmanagement.rskList';
                                params["menuAccessMap"] = 'RSKfrmRskProcess1114';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'rskApprCount',
                "caption":      lang.RSK_APPR,
                "cellTemplate": (container, options) => {
                    container.append(options.data.rskApprCount);
                    if (options.data.rskApprCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                let params = {
                                    "queryType": "RSK"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    1176,
                                            "operationValue": "1",
                                            "criteriaValue":  [ options.data.approvalGroup ]
                                        },
                                        {
                                            "columnValue":    1187,
                                            "operationValue": "1",
                                            "criteriaValue":  [ "WA" ]
                                        },
                                        {
                                            "columnValue":    1241,
                                            "operationValue": "5"
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                let navigateToState = 'app.riskmanagement.rskList';
                                params["menuAccessMap"] = 'RSKfrmRskProcess1114';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'rskTaskCount',
                "caption":      lang.RSK_TASKS,
                "cellTemplate": (container, options) => {
                    container.append(options.data.rskTaskCount);
                    if (options.data.rskTaskCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                let params = {
                                    "queryType": "RSK"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    1215,
                                            "operationValue": "31",
                                            "criteriaValue":  [ options.data.approvalGroup ]
                                        },
                                        {
                                            "columnValue":    1187,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "VD" ]
                                        },
                                        {
                                            "columnValue":    1187,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "CLS" ]
                                        },
                                        {
                                            "columnValue":    1221,
                                            "operationValue": "110"
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                let navigateToState = 'app.riskmanagement.rskList';
                                params["menuAccessMap"] = 'RSKfrmRskProcess1114';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'fmeAssignedCount',
                "caption":      lang.FME_ASSIGNED,
                "cellTemplate":  (cellTemplate, options) => {
                    let container = $(cellTemplate);
                    container.append(options.data.fmeAssignedCount);
                    if (options.data.fmeAssignedCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                let params = {
                                    "queryType": "FME"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    1101,
                                            "operationValue": "31",
                                            "criteriaValue":  [ options.data.approvalGroup ]
                                        },
                                        {
                                            "columnValue":    1112,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "VD" ]
                                        },
                                        {
                                            "columnValue":    1112,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "CLS" ]
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                let navigateToState = 'app.failuremodeeffects.fmelist';
                                params["menuAccessMap"] = 'FMEfrmFmeProcess1098';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'fmeApprCount',
                "caption":      lang.FME_APPR,
                "cellTemplate":  (cellTemplate, options) => {
                    let container = $(cellTemplate);
                    container.append(options.data.fmeApprCount);
                    if (options.data.fmeApprCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                let params = {
                                    "queryType": "FME"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    1256,
                                            "operationValue": "1",
                                            "criteriaValue":  [ options.data.approvalGroup ]
                                        },
                                        {
                                            "columnValue":    1112,
                                            "operationValue": "1",
                                            "criteriaValue":  [ "WA" ]
                                        },
                                        {
                                            "columnValue":    1166,
                                            "operationValue": "5"
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                let navigateToState = 'app.failuremodeeffects.fmelist';
                                params["menuAccessMap"] = 'FMEfrmFmeProcess1098';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'fmeTaskCount',
                "caption":      lang.FME_TASKS,
                "cellTemplate":  (cellTemplate, options) => {
                    let container = $(cellTemplate);
                    container.append(options.data.fmeTaskCount);
                    if (options.data.fmeTaskCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                let params = {
                                    "queryType": "FME"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    1140,
                                            "operationValue": "31",
                                            "criteriaValue":  [ options.data.approvalGroup ]
                                        },
                                        {
                                            "columnValue":    1112,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "VD" ]
                                        },
                                        {
                                            "columnValue":    1112,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "CLS" ]
                                        },
                                        {
                                            "columnValue":    1146,
                                            "operationValue": "110"
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                let navigateToState = 'app.failuremodeeffects.fmelist';
                                params["menuAccessMap"] = 'FMEfrmFmeProcess1098';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'cmAssignedCount',
                "caption":      lang.CM_ASSIGNED,
                "cellTemplate":  (cellTemplate, options) => {
                    let container = $(cellTemplate);
                    container.append(options.data.cmAssignedCount);
                    if (options.data.cmAssignedCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                let params = {
                                    "queryType": "CM"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    1314,
                                            "operationValue": "31",
                                            "criteriaValue":  [ options.data.approvalGroup ]
                                        },
                                        {
                                            "columnValue":    1264,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "VD" ]
                                        },
                                        {
                                            "columnValue":    1264,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "CLS" ]
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                let navigateToState = 'app.changemanagement.cmlist';
                                params["menuAccessMap"] = 'CMfrmCmProcess1130';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'cmApprCount',
                "caption":      lang.CM_APPR,
                "cellTemplate":  (cellTemplate, options) => {
                    let container = $(cellTemplate);
                    container.append(options.data.cmApprCount);
                    if (options.data.cmApprCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                let params = {
                                    "queryType": "CM"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    1319,
                                            "operationValue": "1",
                                            "criteriaValue":  [ options.data.approvalGroup ]
                                        },
                                        {
                                            "columnValue":    1264,
                                            "operationValue": "1",
                                            "criteriaValue":  [ "WA" ]
                                        },
                                        {
                                            "columnValue":    1294,
                                            "operationValue": "5"
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                let navigateToState = 'app.changemanagement.cmlist';
                                params["menuAccessMap"] = 'CMfrmCmProcess1130';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'cmTaskCount',
                "caption":      lang.CM_TASKS,
                "cellTemplate":  (cellTemplate, options) => {
                    let container = $(cellTemplate);
                    container.append(options.data.cmTaskCount);
                    if (options.data.cmTaskCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                let params = {
                                    "queryType": "CM"
                                };
                                let cond = {
                                    "relation":   "AND",
                                    "conditions": [
                                        {
                                            "columnValue":    1316,
                                            "operationValue": "31",
                                            "criteriaValue":  [ options.data.approvalGroup ]
                                        },
                                        {
                                            "columnValue":    1264,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "VD" ]
                                        },
                                        {
                                            "columnValue":    1264,
                                            "operationValue": "20",
                                            "criteriaValue":  [ "CLS" ]
                                        }
                                    ]
                                };
                                params["conditions"] = JSON.stringify(cond);
                                let navigateToState = 'app.changemanagement.cmlist';
                                params["menuAccessMap"] = 'CMfrmCmProcess1130';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'sfeWitnessCount',
                "caption":      lang.SFE_WITNESS,
                "cellTemplate": (cellTemplate, options) => {
                    let container = $(cellTemplate);
                    container.append(options.data.sfeWitnessCount);
                    if (options.data.sfeWitnessCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                let params = {
                                    "approvalGroup":   options.data.approvalGroup,
                                    "isWitnessQuery":  true,
                                    "isFromDashboard": true,
                                    "QEChoice":        "NO_COND"
                                };
                                let navigateToState = 'app.shopfloorexecution.sfelist';
                                params["menuAccessMap"] = 'SFEfrmSfeProcess822';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'sfeActionItemCount',
                "caption":      lang.SFE_ACTION_ITEM,
                "cellTemplate": (cellTemplate, options) => {
                    let container = $(cellTemplate);
                    container.append(options.data.sfeActionItemCount);
                    if (options.data.sfeActionItemCount > 0 && self.userData.moduleId == this.enums.MODULE_NAME.SFE) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                let params = {
                                    "loginId":                           options.data.loginid,
                                    "approvalGroup":                     options.data.approvalGroup,
                                    "isActionItemQueryForApprovalGroup": true,
                                    "isActionItemQuery":                 true,
                                    "isFromDashboard":                   true,
                                    "QEChoice":                          "NO_COND"
                                };
                                let navigateToState = 'app.shopfloorexecution.sfelist';
                                params["menuAccessMap"] = 'SFEfrmSfeProcess822';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            }];
        return columns;
    }
    //
    getOpListGridColumns(lang) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang.STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'operationStatus',
                "caption":   lang.OPERATION_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang.STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'device',
                "caption":   'Device'
            },
            {
                "alignment": 'center',
                "dataField": 'startTime',
                "dataType":  'string',
                "caption":   lang.START_TIME
            },
            {
                "alignment":    'center',
                "dataField":    'duration',
                "caption":      'Time Remaining (Mins)',
                "cellTemplate":  (cellTemplate, options) => {
                    let container = $(cellTemplate);
                    if (options.data.duration <= 0) {
                        container.addClass('tip-red-background');
                    } else if (options.data.duration <= 20) {
                        container.addClass('tip-yellow-background');
                    }
                    container[0].innerText = options.data.duration;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'launchExternalType',
                "caption":   lang.OPERATION_METHOD
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   lang.SUB_STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'qtyMfg',
                "caption":   lang.MFG_COMPLETION_QTY
            },
            {
                "alignment": 'center',
                "dataField": 'qtyAccepted',
                "caption":   lang.ACCEPTED_QTY
            },
            {
                "alignment": 'center',
                "dataField": 'qtyScrap',
                "caption":   lang.SCRAPPED_QTY
            },
            {
                "alignment": 'center',
                "dataField": 'qtyNcr',
                "caption":   lang.NCR_QTY
            },
            {
                "alignment": 'center',
                "dataField": 'workOrderQty',
                "caption":   lang.TOTAL_QTY
            },
            {
                "alignment":          'center',
                "dataField":          'opControlInspection',
                "caption":            lang.INSPECTION,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlInspection == 'T' || data.opControlInspection == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'altOperation',
                "caption":   lang.ALTERNATE_OPERATION
            }
        ];
        return columns;
    }

    getColumnsForCountAssignedRecords() {
        let ara = [
            'amCount',
            'caAssignedCount',
            'caApprCount',
            'caTaskCount',
            'chAssignedCount',
            'chApprCount',
            'dmAssignedCount',
            'dmApprCount',
            'ipCommCritCount',
            'ipCriteriaCount',
            'manufacturingPlanCount',
            'ncAssignedCount',
            'ncApprCount',
            'ncTaskCount',
            'riCommCritCount',
            'riCriteriaCount',
            'workOrderCount',
            'fmeAssignedCount',
            'fmeApprCount',
            'fmeTaskCount',
            'apqAssignedCount',
            'apqApprCount',
            'apqTaskCount',
            'rskAssignedCount',
            'rskApprCount',
            'rskTaskCount',
            'cmAssignedCount',
            'cmApprCount',
            'cmTaskCount',
            'sfeActionItemCount'
        ];
        return ara;
    }

    getDashboardGridData(dateToFrmtDateDetailed) {
        if (this.dashboardGridData) {
            return this.dashboardGridData;
        } else {
            this.dashboardGridData = this.getSfeDashboardGridData(dateToFrmtDateDetailed);
            return this.dashboardGridData;
        }
    }

    formatDateAfterSubtractingMins(dateToFrmtDateDetailed, dateObj, minsToSubtract) {
        if (dateObj && minsToSubtract) {
            let dateToFormat = new Date(dateObj);
            dateToFormat.setMinutes(dateToFormat.getMinutes() - minsToSubtract);
            return dateToFrmtDateDetailed(dateToFormat);
        } else {
            return null;
        }
    }

    getSfeDashboardGridData(dateToFrmtDateDetailed) {
        let data = [
            {
                "workOrder":              "N7.3.18.2",
                "partNumber":             "AA00-55",
                "device":                 "Oven 1",
                "startTime":              this.formatDateAfterSubtractingMins(dateToFrmtDateDetailed, new Date(), 125),
                "duration":               19,
                "stepSn":                 31740,
                "groupId":                2018388,
                "routeRev":               1,
                "operationCode":          "ASSY",
                "stepOrder":              10,
                "altOperation":           "N",
                "operationHours":         0,
                "businessUnit":           "ORA",
                "workCenter":             null,
                "operationStatus":        "S",
                "deptCode":               null,
                "reworkType":             null,
                "processCode":            null,
                "toolNum":                null,
                "priorityOverrideType":   null,
                "skillLevel":             null,
                "launchExternalType":     "N",
                "stepOrderDesc":          null,
                "whoModifiedStep":        "njp",
                "dateModifiedStep":       1530622532000,
                "hostMrpType":            null,
                "hostOrganization":       null,
                "hostLastImportDate":     -2209140000000,
                "hostItemid":             0,
                "stepOrderSub":           1,
                "fromHost":               "F",
                "reworkStep":             "F",
                "stepOrderMtsn":          0,
                "stepOrderAttachmentGrp": 0,
                "opControlInspection":    "F",
                "opControlManufacturing": "F",
                "opControlOsp":           "F",
                "qtyAccepted":            0,
                "qtyScrap":               0,
                "qtyNcr":                 0,
                "qtyMfg":                 0,
                "opcodeRevision":         128,
                "operationDesc":          "Assembly Operation",
                "workOrderQty":           15,
                "ipCompletedQty":         0,
                "prevFailedCount":        0,
                "openNcCount":            0,
                "closedNcCount":          0,
                "openFailchainNcCount":   0,
                "ncFlagCount":            0,
                "ncClosedFlagCount":      0,
                "reqSfeWitness":          null,
                "rstatus":                "A",
                "gworkOrderOperStepsPk":  1272965
            },
            {
                "workOrder":              "N7.3.18.2",
                "partNumber":             "AA00-55",
                "device":                 "Oven 2",
                "startTime":              this.formatDateAfterSubtractingMins(dateToFrmtDateDetailed, new Date(), 133),
                "duration":               27,
                "stepSn":                 31741,
                "groupId":                2018389,
                "routeRev":               1,
                "operationCode":          "T/I",
                "stepOrder":              20,
                "altOperation":           "N",
                "operationHours":         0,
                "businessUnit":           "ORA",
                "workCenter":             null,
                "operationStatus":        "S",
                "deptCode":               null,
                "reworkType":             null,
                "processCode":            null,
                "toolNum":                null,
                "priorityOverrideType":   null,
                "skillLevel":             null,
                "launchExternalType":     "S",
                "stepOrderDesc":          null,
                "whoModifiedStep":        "njp",
                "dateModifiedStep":       1530622532000,
                "hostMrpType":            null,
                "hostOrganization":       null,
                "hostLastImportDate":     -2209140000000,
                "hostItemid":             0,
                "stepOrderSub":           1,
                "fromHost":               "F",
                "reworkStep":             "F",
                "stepOrderMtsn":          0,
                "stepOrderAttachmentGrp": 0,
                "opControlInspection":    "T",
                "opControlManufacturing": "F",
                "opControlOsp":           "F",
                "qtyAccepted":            0,
                "qtyScrap":               0,
                "qtyNcr":                 0,
                "qtyMfg":                 0,
                "opcodeRevision":         1,
                "operationDesc":          null,
                "workOrderQty":           15,
                "ipCompletedQty":         0,
                "prevFailedCount":        0,
                "openNcCount":            0,
                "closedNcCount":          0,
                "openFailchainNcCount":   0,
                "ncFlagCount":            0,
                "ncClosedFlagCount":      0,
                "reqSfeWitness":          null,
                "rstatus":                "A",
                "gworkOrderOperStepsPk":  1272966
            },
            {
                "workOrder":              "N7.3.18.2",
                "partNumber":             "AA00-55",
                "device":                 "Oven 3",
                "startTime":              this.formatDateAfterSubtractingMins(dateToFrmtDateDetailed, new Date(), 201),
                "duration":               -11,
                "stepSn":                 31742,
                "groupId":                2018390,
                "routeRev":               1,
                "operationCode":          "FINS",
                "stepOrder":              30,
                "altOperation":           "N",
                "operationHours":         0,
                "businessUnit":           "ORA",
                "workCenter":             null,
                "operationStatus":        "S",
                "deptCode":               null,
                "reworkType":             null,
                "processCode":            null,
                "toolNum":                null,
                "priorityOverrideType":   null,
                "skillLevel":             null,
                "launchExternalType":     "S",
                "stepOrderDesc":          null,
                "whoModifiedStep":        "njp",
                "dateModifiedStep":       1530622532000,
                "hostMrpType":            null,
                "hostOrganization":       null,
                "hostLastImportDate":     -2209140000000,
                "hostItemid":             0,
                "stepOrderSub":           1,
                "fromHost":               "F",
                "reworkStep":             "F",
                "stepOrderMtsn":          0,
                "stepOrderAttachmentGrp": 0,
                "opControlInspection":    "T",
                "opControlManufacturing": "F",
                "opControlOsp":           "F",
                "qtyAccepted":            0,
                "qtyScrap":               0,
                "qtyNcr":                 0,
                "qtyMfg":                 0,
                "opcodeRevision":         1,
                "operationDesc":          null,
                "workOrderQty":           15,
                "ipCompletedQty":         0,
                "prevFailedCount":        0,
                "openNcCount":            0,
                "closedNcCount":          0,
                "openFailchainNcCount":   0,
                "ncFlagCount":            0,
                "ncClosedFlagCount":      0,
                "reqSfeWitness":          null,
                "rstatus":                "A",
                "gworkOrderOperStepsPk":  1272967
            },
            {
                "workOrder":              "N7.3.18.2",
                "partNumber":             "AA00-55",
                "device":                 "Oven 4",
                "startTime":              this.formatDateAfterSubtractingMins(dateToFrmtDateDetailed, new Date(), 272),
                "duration":               53,
                "stepSn":                 31743,
                "groupId":                2018391,
                "routeRev":               1,
                "operationCode":          "DISP",
                "stepOrder":              40,
                "altOperation":           "N",
                "operationHours":         0,
                "businessUnit":           "ORA",
                "workCenter":             null,
                "operationStatus":        "S",
                "deptCode":               null,
                "reworkType":             null,
                "processCode":            null,
                "toolNum":                null,
                "priorityOverrideType":   null,
                "skillLevel":             null,
                "launchExternalType":     "I",
                "stepOrderDesc":          null,
                "whoModifiedStep":        "njp",
                "dateModifiedStep":       1530622532000,
                "hostMrpType":            null,
                "hostOrganization":       null,
                "hostLastImportDate":     -2209140000000,
                "hostItemid":             0,
                "stepOrderSub":           1,
                "fromHost":               "F",
                "reworkStep":             "F",
                "stepOrderMtsn":          0,
                "stepOrderAttachmentGrp": 0,
                "opControlInspection":    "T",
                "opControlManufacturing": "F",
                "opControlOsp":           "F",
                "qtyAccepted":            0,
                "qtyScrap":               0,
                "qtyNcr":                 0,
                "qtyMfg":                 0,
                "opcodeRevision":         3,
                "operationDesc":          "Final Inspection ",
                "workOrderQty":           15,
                "ipCompletedQty":         0,
                "prevFailedCount":        0,
                "openNcCount":            0,
                "closedNcCount":          0,
                "openFailchainNcCount":   0,
                "ncFlagCount":            0,
                "ncClosedFlagCount":      0,
                "reqSfeWitness":          null,
                "rstatus":                "A",
                "gworkOrderOperStepsPk":  1272968
            }, {
                "workOrder":              "N7.3.18.3",
                "partNumber":             "AA00-56",
                "device":                 "Oven 1",
                "startTime":              this.formatDateAfterSubtractingMins(dateToFrmtDateDetailed, new Date(), 311),
                "duration":               43,
                "stepSn":                 31740,
                "groupId":                2018388,
                "routeRev":               1,
                "operationCode":          "ASSY",
                "stepOrder":              10,
                "altOperation":           "N",
                "operationHours":         0,
                "businessUnit":           "ORA",
                "workCenter":             null,
                "operationStatus":        "S",
                "deptCode":               null,
                "reworkType":             null,
                "processCode":            null,
                "toolNum":                null,
                "priorityOverrideType":   null,
                "skillLevel":             null,
                "launchExternalType":     "N",
                "stepOrderDesc":          null,
                "whoModifiedStep":        "njp",
                "dateModifiedStep":       1530622532000,
                "hostMrpType":            null,
                "hostOrganization":       null,
                "hostLastImportDate":     -2209140000000,
                "hostItemid":             0,
                "stepOrderSub":           1,
                "fromHost":               "F",
                "reworkStep":             "F",
                "stepOrderMtsn":          0,
                "stepOrderAttachmentGrp": 0,
                "opControlInspection":    "F",
                "opControlManufacturing": "F",
                "opControlOsp":           "F",
                "qtyAccepted":            0,
                "qtyScrap":               0,
                "qtyNcr":                 0,
                "qtyMfg":                 0,
                "opcodeRevision":         128,
                "operationDesc":          "Assembly Operation",
                "workOrderQty":           15,
                "ipCompletedQty":         0,
                "prevFailedCount":        0,
                "openNcCount":            0,
                "closedNcCount":          0,
                "openFailchainNcCount":   0,
                "ncFlagCount":            0,
                "ncClosedFlagCount":      0,
                "reqSfeWitness":          null,
                "rstatus":                "A",
                "gworkOrderOperStepsPk":  1272965
            },
            {
                "workOrder":              "N7.3.18.3",
                "partNumber":             "AA00-56",
                "device":                 "Oven 2",
                "startTime":              this.formatDateAfterSubtractingMins(dateToFrmtDateDetailed, new Date(), 329),
                "duration":               29,
                "stepSn":                 31741,
                "groupId":                2018389,
                "routeRev":               1,
                "operationCode":          "T/I",
                "stepOrder":              20,
                "altOperation":           "N",
                "operationHours":         0,
                "businessUnit":           "ORA",
                "workCenter":             null,
                "operationStatus":        "S",
                "deptCode":               null,
                "reworkType":             null,
                "processCode":            null,
                "toolNum":                null,
                "priorityOverrideType":   null,
                "skillLevel":             null,
                "launchExternalType":     "S",
                "stepOrderDesc":          null,
                "whoModifiedStep":        "njp",
                "dateModifiedStep":       1530622532000,
                "hostMrpType":            null,
                "hostOrganization":       null,
                "hostLastImportDate":     -2209140000000,
                "hostItemid":             0,
                "stepOrderSub":           1,
                "fromHost":               "F",
                "reworkStep":             "F",
                "stepOrderMtsn":          0,
                "stepOrderAttachmentGrp": 0,
                "opControlInspection":    "T",
                "opControlManufacturing": "F",
                "opControlOsp":           "F",
                "qtyAccepted":            0,
                "qtyScrap":               0,
                "qtyNcr":                 0,
                "qtyMfg":                 0,
                "opcodeRevision":         1,
                "operationDesc":          null,
                "workOrderQty":           15,
                "ipCompletedQty":         0,
                "prevFailedCount":        0,
                "openNcCount":            0,
                "closedNcCount":          0,
                "openFailchainNcCount":   0,
                "ncFlagCount":            0,
                "ncClosedFlagCount":      0,
                "reqSfeWitness":          null,
                "rstatus":                "A",
                "gworkOrderOperStepsPk":  1272966
            },
            {
                "workOrder":              "N7.3.18.3",
                "partNumber":             "AA00-56",
                "device":                 "Oven 3",
                "startTime":              this.formatDateAfterSubtractingMins(dateToFrmtDateDetailed, new Date(), 167),
                "duration":               100,
                "stepSn":                 31742,
                "groupId":                2018390,
                "routeRev":               1,
                "operationCode":          "FINS",
                "stepOrder":              30,
                "altOperation":           "N",
                "operationHours":         0,
                "businessUnit":           "ORA",
                "workCenter":             null,
                "operationStatus":        "S",
                "deptCode":               null,
                "reworkType":             null,
                "processCode":            null,
                "toolNum":                null,
                "priorityOverrideType":   null,
                "skillLevel":             null,
                "launchExternalType":     "S",
                "stepOrderDesc":          null,
                "whoModifiedStep":        "njp",
                "dateModifiedStep":       1530622532000,
                "hostMrpType":            null,
                "hostOrganization":       null,
                "hostLastImportDate":     -2209140000000,
                "hostItemid":             0,
                "stepOrderSub":           1,
                "fromHost":               "F",
                "reworkStep":             "F",
                "stepOrderMtsn":          0,
                "stepOrderAttachmentGrp": 0,
                "opControlInspection":    "T",
                "opControlManufacturing": "F",
                "opControlOsp":           "F",
                "qtyAccepted":            0,
                "qtyScrap":               0,
                "qtyNcr":                 0,
                "qtyMfg":                 0,
                "opcodeRevision":         1,
                "operationDesc":          null,
                "workOrderQty":           15,
                "ipCompletedQty":         0,
                "prevFailedCount":        0,
                "openNcCount":            0,
                "closedNcCount":          0,
                "openFailchainNcCount":   0,
                "ncFlagCount":            0,
                "ncClosedFlagCount":      0,
                "reqSfeWitness":          null,
                "rstatus":                "A",
                "gworkOrderOperStepsPk":  1272967
            },
            {
                "workOrder":              "N7.3.18.3",
                "partNumber":             "AA00-56",
                "device":                 "Oven 4",
                "startTime":              this.formatDateAfterSubtractingMins(dateToFrmtDateDetailed, new Date(), 139),
                "duration":               43,
                "stepSn":                 31743,
                "groupId":                2018391,
                "routeRev":               1,
                "operationCode":          "DISP",
                "stepOrder":              40,
                "altOperation":           "N",
                "operationHours":         0,
                "businessUnit":           "ORA",
                "workCenter":             null,
                "operationStatus":        "S",
                "deptCode":               null,
                "reworkType":             null,
                "processCode":            null,
                "toolNum":                null,
                "priorityOverrideType":   null,
                "skillLevel":             null,
                "launchExternalType":     "I",
                "stepOrderDesc":          null,
                "whoModifiedStep":        "njp",
                "dateModifiedStep":       1530622532000,
                "hostMrpType":            null,
                "hostOrganization":       null,
                "hostLastImportDate":     -2209140000000,
                "hostItemid":             0,
                "stepOrderSub":           1,
                "fromHost":               "F",
                "reworkStep":             "F",
                "stepOrderMtsn":          0,
                "stepOrderAttachmentGrp": 0,
                "opControlInspection":    "T",
                "opControlManufacturing": "F",
                "opControlOsp":           "F",
                "qtyAccepted":            0,
                "qtyScrap":               0,
                "qtyNcr":                 0,
                "qtyMfg":                 0,
                "opcodeRevision":         3,
                "operationDesc":          "Final Inspection ",
                "workOrderQty":           15,
                "ipCompletedQty":         0,
                "prevFailedCount":        0,
                "openNcCount":            0,
                "closedNcCount":          0,
                "openFailchainNcCount":   0,
                "ncFlagCount":            0,
                "ncClosedFlagCount":      0,
                "reqSfeWitness":          null,
                "rstatus":                "A",
                "gworkOrderOperStepsPk":  1272968
            }, {
                "workOrder":              "N7.3.18.4",
                "partNumber":             "AA00-57",
                "device":                 "Oven 1",
                "startTime":              this.formatDateAfterSubtractingMins(dateToFrmtDateDetailed, new Date(), 151),
                "duration":               36,
                "stepSn":                 31740,
                "groupId":                2018388,
                "routeRev":               1,
                "operationCode":          "ASSY",
                "stepOrder":              10,
                "altOperation":           "N",
                "operationHours":         0,
                "businessUnit":           "ORA",
                "workCenter":             null,
                "operationStatus":        "S",
                "deptCode":               null,
                "reworkType":             null,
                "processCode":            null,
                "toolNum":                null,
                "priorityOverrideType":   null,
                "skillLevel":             null,
                "launchExternalType":     "N",
                "stepOrderDesc":          null,
                "whoModifiedStep":        "njp",
                "dateModifiedStep":       1530622532000,
                "hostMrpType":            null,
                "hostOrganization":       null,
                "hostLastImportDate":     -2209140000000,
                "hostItemid":             0,
                "stepOrderSub":           1,
                "fromHost":               "F",
                "reworkStep":             "F",
                "stepOrderMtsn":          0,
                "stepOrderAttachmentGrp": 0,
                "opControlInspection":    "F",
                "opControlManufacturing": "F",
                "opControlOsp":           "F",
                "qtyAccepted":            0,
                "qtyScrap":               0,
                "qtyNcr":                 0,
                "qtyMfg":                 0,
                "opcodeRevision":         128,
                "operationDesc":          "Assembly Operation",
                "workOrderQty":           15,
                "ipCompletedQty":         0,
                "prevFailedCount":        0,
                "openNcCount":            0,
                "closedNcCount":          0,
                "openFailchainNcCount":   0,
                "ncFlagCount":            0,
                "ncClosedFlagCount":      0,
                "reqSfeWitness":          null,
                "rstatus":                "A",
                "gworkOrderOperStepsPk":  1272965
            },
            {
                "workOrder":              "N7.3.18.4",
                "partNumber":             "AA00-57",
                "device":                 "Oven 2",
                "startTime":              this.formatDateAfterSubtractingMins(dateToFrmtDateDetailed, new Date(), 249),
                "duration":               20,
                "stepSn":                 31741,
                "groupId":                2018389,
                "routeRev":               1,
                "operationCode":          "T/I",
                "stepOrder":              20,
                "altOperation":           "N",
                "operationHours":         0,
                "businessUnit":           "ORA",
                "workCenter":             null,
                "operationStatus":        "S",
                "deptCode":               null,
                "reworkType":             null,
                "processCode":            null,
                "toolNum":                null,
                "priorityOverrideType":   null,
                "skillLevel":             null,
                "launchExternalType":     "S",
                "stepOrderDesc":          null,
                "whoModifiedStep":        "njp",
                "dateModifiedStep":       1530622532000,
                "hostMrpType":            null,
                "hostOrganization":       null,
                "hostLastImportDate":     -2209140000000,
                "hostItemid":             0,
                "stepOrderSub":           1,
                "fromHost":               "F",
                "reworkStep":             "F",
                "stepOrderMtsn":          0,
                "stepOrderAttachmentGrp": 0,
                "opControlInspection":    "T",
                "opControlManufacturing": "F",
                "opControlOsp":           "F",
                "qtyAccepted":            0,
                "qtyScrap":               0,
                "qtyNcr":                 0,
                "qtyMfg":                 0,
                "opcodeRevision":         1,
                "operationDesc":          null,
                "workOrderQty":           15,
                "ipCompletedQty":         0,
                "prevFailedCount":        0,
                "openNcCount":            0,
                "closedNcCount":          0,
                "openFailchainNcCount":   0,
                "ncFlagCount":            0,
                "ncClosedFlagCount":      0,
                "reqSfeWitness":          null,
                "rstatus":                "A",
                "gworkOrderOperStepsPk":  1272966
            },
            {
                "workOrder":              "N7.3.18.4",
                "partNumber":             "AA00-57",
                "device":                 "Oven 3",
                "startTime":              this.formatDateAfterSubtractingMins(dateToFrmtDateDetailed, new Date(), 183),
                "duration":               62,
                "stepSn":                 31742,
                "groupId":                2018390,
                "routeRev":               1,
                "operationCode":          "FINS",
                "stepOrder":              30,
                "altOperation":           "N",
                "operationHours":         0,
                "businessUnit":           "ORA",
                "workCenter":             null,
                "operationStatus":        "S",
                "deptCode":               null,
                "reworkType":             null,
                "processCode":            null,
                "toolNum":                null,
                "priorityOverrideType":   null,
                "skillLevel":             null,
                "launchExternalType":     "S",
                "stepOrderDesc":          null,
                "whoModifiedStep":        "njp",
                "dateModifiedStep":       1530622532000,
                "hostMrpType":            null,
                "hostOrganization":       null,
                "hostLastImportDate":     -2209140000000,
                "hostItemid":             0,
                "stepOrderSub":           1,
                "fromHost":               "F",
                "reworkStep":             "F",
                "stepOrderMtsn":          0,
                "stepOrderAttachmentGrp": 0,
                "opControlInspection":    "T",
                "opControlManufacturing": "F",
                "opControlOsp":           "F",
                "qtyAccepted":            0,
                "qtyScrap":               0,
                "qtyNcr":                 0,
                "qtyMfg":                 0,
                "opcodeRevision":         1,
                "operationDesc":          null,
                "workOrderQty":           15,
                "ipCompletedQty":         0,
                "prevFailedCount":        0,
                "openNcCount":            0,
                "closedNcCount":          0,
                "openFailchainNcCount":   0,
                "ncFlagCount":            0,
                "ncClosedFlagCount":      0,
                "reqSfeWitness":          null,
                "rstatus":                "A",
                "gworkOrderOperStepsPk":  1272967
            },
            {
                "workOrder":              "N7.3.18.4",
                "partNumber":             "AA00-57",
                "device":                 "Oven 4",
                "startTime":              this.formatDateAfterSubtractingMins(dateToFrmtDateDetailed, new Date(), 108),
                "duration":               77,
                "stepSn":                 31743,
                "groupId":                2018391,
                "routeRev":               1,
                "operationCode":          "DISP",
                "stepOrder":              40,
                "altOperation":           "N",
                "operationHours":         0,
                "businessUnit":           "ORA",
                "workCenter":             null,
                "operationStatus":        "S",
                "deptCode":               null,
                "reworkType":             null,
                "processCode":            null,
                "toolNum":                null,
                "priorityOverrideType":   null,
                "skillLevel":             null,
                "launchExternalType":     "I",
                "stepOrderDesc":          null,
                "whoModifiedStep":        "njp",
                "dateModifiedStep":       1530622532000,
                "hostMrpType":            null,
                "hostOrganization":       null,
                "hostLastImportDate":     -2209140000000,
                "hostItemid":             0,
                "stepOrderSub":           1,
                "fromHost":               "F",
                "reworkStep":             "F",
                "stepOrderMtsn":          0,
                "stepOrderAttachmentGrp": 0,
                "opControlInspection":    "T",
                "opControlManufacturing": "F",
                "opControlOsp":           "F",
                "qtyAccepted":            0,
                "qtyScrap":               0,
                "qtyNcr":                 0,
                "qtyMfg":                 0,
                "opcodeRevision":         3,
                "operationDesc":          "Final Inspection ",
                "workOrderQty":           15,
                "ipCompletedQty":         0,
                "prevFailedCount":        0,
                "openNcCount":            0,
                "closedNcCount":          0,
                "openFailchainNcCount":   0,
                "ncFlagCount":            0,
                "ncClosedFlagCount":      0,
                "reqSfeWitness":          null,
                "rstatus":                "A",
                "gworkOrderOperStepsPk":  1272968
            }];
        return data;
    }

    getTrendGridColumns(self) {
        var lang = self.vari[0];
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'displayOrder',
                "caption":   lang.DISPLAY_ORDER
            },
            {
                "alignment":    'center',
                "dataField":    'description',
                "caption":      lang.DESCRIPTION,
                "cellTemplate": (cellTemplate, options) => {
                    const container = $(cellTemplate);
                    if (options.data.description) {
                        container.append(`${options.data.description} `);
                    } else {
                        container.append(`${""} `);
                    }
                    if (options.data.isDefined == "T" || (options.data.drillDownTable != null && options.data.drillDownTable != "")) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                self.drillDownClicked(options.data);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'value',
                "caption":      lang.VALUE_ELEMENT,
                "cellTemplate": (cellTemplate, options) => {
                    let container = $(cellTemplate);
                    // container[0].innerText = Number(options.data.measure).toFixed(options.data.minimumDecimalPrecision == null ? 2 : options.data.minimumDecimalPrecision);
                    container[0].innerText = options.data.value;
                    if ((options.data.alertLow != null && options.data.value < options.data.alertLow)
                        || (options.data.alertHigh != null && options.data.value > options.data.alertHigh)) {
                        container.addClass('tip-red-background');
                    } else if ((options.data.alarmLow != null && options.data.value < options.data.alarmLow)
                    || (options.data.alarmHigh != null && options.data.value > options.data.alarmHigh))  {
                        container.addClass('tip-yellow-background');
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'alertHigh',
                "caption":   lang.HIGH_ALERT
            },
            {
                "alignment": 'center',
                "dataField": 'alertLow',
                "caption":   lang.LOW_ALERT
            },
            {
                "alignment": 'center',
                "dataField": 'alarmHigh',
                "caption":   lang.HIGH_ALARM
            },
            {
                "alignment": 'center',
                "dataField": 'alarmLow',
                "caption":   lang.LOW_ALERM
            },
            {
                "alignment": 'center',
                "dataField": 'slope',
                "caption":   lang.SLOPE
            },
            {
                "alignment":    'center',
                "dataField":    'trend',
                "caption":      lang.TREND,
                "cellTemplate": (cellTemplate, options) => {
                    let container = $(cellTemplate);
                    if (options.data.trendHigh != null && options.data.slope > options.data.trendHigh) {
                        container.append('<i class="glyphicon glyphicon-arrow-up"></i>');
                    } else if (options.data.trendLow != null && options.data.slope < options.data.trendLow) {
                        container.append('<i class="glyphicon glyphicon-arrow-down"></i>');
                    } else if (options.data.trendLow != null && options.data.trendHigh != null) {
                        container.append('<i style="font-size: 18px" class="glyphicon glyphicon-resize-horizontal"></i>');
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'itemId',
                "caption":   lang.ITEM_ID
            },
            {
                "alignment": 'center',
                "dataField": 'trendHigh',
                "caption":   lang.TREND_HIGH
            },
            {
                "alignment": 'center',
                "dataField": 'trendLow',
                "caption":   lang.TREND_LOW
            },
            {
                "alignment": 'center',
                "dataField": 'drillDownTable',
                "caption":   lang.DRILL_DOWN_TABLE
            },
            {
                "alignment":          'center',
                "dataField":          'emailOnAlertHigh',
                "caption":            lang.HIGH_ALERT_EMAIL,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = data.emailOnAlertHigh == 'T' ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'emailOnAlertLow',
                "caption":            lang.LOW_ALERT_EMAIL,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = data.emailOnAlertLow == 'T' ? true : false;
                    return cellvalue;
                }
            }
        ];
        return columns;
    }

    getDashboardTrendData(params: DashboardCountRequestDTO) {
        return this.angularDataService.getDashboardTrendData(params).pipe(
            map(response => response.body)
        );
    }

    deleteDashboardTrendRow(params: DashboardUserTrendDeleteRequestDTO) {
        return this.angularDataService.deleteDashboardTrendRow(params).pipe(
            map(response => response.body)
        );
    }

    getDashboardConfigListForCreate() {
        return this.angularDataService.getDashboardConfigListForCreate().pipe(
            map(response => response.body)
        );
    }

    getSelectConfigGridColumns(self) {
        var lang = self.vari[0];
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'description',
                "caption":   lang.DESCRIPTION
            }
        ];
        return columns;
    }

    getWorkOrderCallBoard(self) {
        let lang = self.vari[0];
        let thisSvc = this;
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'approvalGroup',
                "caption":   lang.APPROVAL_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment":    'center',
                "dataField":    'sfeInspectionCount',
                "caption":      lang.SFE_INSPECTION,
                "cellTemplate": (cellTemplate, options) => {
                    const container = $(cellTemplate);
                    container.append(options.data.sfeInspectionCount);
                    if (options.data.sfeInspectionCount > 0) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .on("click", () => {
                                let params = {
                                    "approvalGroup":     options.data.approvalGroup,
                                    "isInspectionQuery": true,
                                    "isFromDashboard":   true,
                                    "QEChoice":          "NO_COND"
                                };
                                let navigateToState = 'app.shopfloorexecution.sfelist';
                                params["menuAccessMap"] = 'SFEfrmSfeProcess822';
                                thisSvc.navigateToScreen(self, options.data.businessUnit, navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            }];
        return columns;
    }

    insertDashboardTrendRow(params: DashboardUserTrendInsertRequestDTO) {
        return this.angularDataService.insertDashboardTrendRow(params).pipe(
            map(response => response.body)
        );
    }

    reorderDashboardTrendRows(params: ReorderDashboardTrendRequestDTO) {
        return this.angularDataService.reorderDashboardTrendRows(params).pipe(
            map(response => response.body)
        );
    }

    getApprovalGroupGridData(params: DashboardCountRequestDTO) {
        return this.angularDataService.getActionCountsForApporvalGroup(params).pipe(
            map(response => response.body)
        );
    }

    refreshParticularTrendData(params: RefreshDataRequestDTO) {
        return this.angularDataService.refreshTrendData(params).pipe(
            map(response => response.body)
        );
    }

    getUniqueColumnInfoToNavigate(drilldownTable) {
        switch (drilldownTable) {
            case "NONCONFORM":
                return {
                    "id":              115,
                    "displayKey":      "NC_NUMBER",
                    "queryType":       "NC",
                    "stateToNavigate": "app.nonconformance.nclist",
                    "menuAccessMap":   "NCfrmNcProcess65",
                    "operationValue":  1
                };
            case "AM_RECORD":
                return {
                    "id":              21,
                    "displayKey":      "SEQUENCE_NUMBER",
                    "queryType":       "AM",
                    "stateToNavigate": "app.auditprocess.auditlist",
                    "menuAccessMap":   "AMfrmAMAudit384",
                    "operationValue":  51
                };
            case "CORRECT":
                return {
                    "id":              53,
                    "displayKey":      "CA_NUMBER",
                    "queryType":       "CA",
                    "stateToNavigate": "app.correctiveaction.calist",
                    "menuAccessMap":   "CAfrmCaProcess1",
                    "operationValue":  1
                };
            case "IP_RECORD":
                return {
                    "id":              532,
                    "displayKey":      "SEQUENCE_NUMBER",
                    "queryType":       "IP",
                    "stateToNavigate": "app.ipinspect.ipinspectlist",
                    "menuAccessMap":   "IPfrmIpInspect4",
                    "operationValue":  51
                };
            case "RI_RECORD":
                return {
                    "id":              356,
                    "displayKey":      "SEQUENCE_NUMBER",
                    "queryType":       "RI",
                    "stateToNavigate": "app.receivinginspection.receivinginspectionlist",
                    "menuAccessMap":   "RIfrmRIInspect2",
                    "operationValue":  51
                };
            default:
                return {};
        }
    }

    saveChartOrdersForDashboard(params: SaveChartOrdersInGDashboardUserWebRequestDTO) {
        return this.angularDataService.saveChartOrdersForDashboard(params).pipe(
            map(response => response.body)
        );
    }

    getDashboardModuleSetupData(params: ModuleSetupRequestDTO) {
        return this.angularDataService.getDashboardModuleSetupData(params).pipe(
            map(response => response.body)
        )
    }
}
