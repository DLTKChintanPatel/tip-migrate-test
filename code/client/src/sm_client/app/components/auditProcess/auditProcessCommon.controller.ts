import $log from 'hlog';
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import BaseComponentController from "../baseComponent.controller";
import { AuditProcessDomain } from "./auditProcess.domain";
import { AuditProcessService } from "./auditProcess.service";
import { dateToFrmtDate } from '../../utils/dateUtils';
import { firstValueFrom } from '../../utils/observableUtils';
import { AuditListResultDTO } from '../../common/dataservice/dto/auditListResultDTO.model';

export class AuditProcessCommonController extends BaseComponentController {
    isAmSchedulingDisabled: boolean;
    $q: any;
    sequenceNumber: any;
    revision: number;
    auditType: string;
    auditStatus: string;
    businessUnit: string;
    assignedTo: string;
    dateAuditDue: any;
    

    constructor(public name: string, 
        public auditProcessService: AuditProcessService,
        public domain: AuditProcessDomain,
        public tipSharedService: TipSharedService) {
        super(name, tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);
    }

    setPwadmin() {
        if (!this.domain.amPwadmin) {
            return firstValueFrom(this.auditProcessService.getAMPwadmin()).then(data => {
                $log.info('get AMPWADMIN: ', data);
                if (data.message) {
                    this.tipSharedService.uiRouter.stateService.go('error', { "data": data.message });
                } else {
                    this.domain.setAmPwadmin(data.pwadmin);
                    this.isAmSchedulingDisabled = true;
                    if (this.domain.getAmPwadmin() && this.domain.getAmPwadmin().alwCreateSchedAudit == "T") {
                        this.isAmSchedulingDisabled = false;
                    }
                }
            });
        } else {
            return Promise.resolve();
            // let deferred = this.$q.defer();
            // deferred.resolve([]);
            // return deferred.promise;
        }
    }

    // setHeaderInfo(rowData, thisScope) {
    //     if (rowData) {
    //         thisScope.sequenceNumber = rowData.amsn;
    //         thisScope.revision = rowData.revision;
    //         thisScope.auditType = rowData.auditType;
    //         thisScope.auditStatus = rowData.auditStatus;
    //         thisScope.businessUnit = rowData.businessUnit;
    //         thisScope.assignedTo = rowData.assignedTo;
    //         thisScope.dateAuditDue = dateToFrmtDate(rowData.scheduledDate);
    //     }
    // }

    setHeaderInfo(rowData: AuditListResultDTO) {
        if (rowData) {
            this.sequenceNumber = rowData.amsn;
            this.revision = rowData.revision;
            this.auditType = rowData.auditType;
            this.auditStatus = rowData.auditStatus;
            this.businessUnit = rowData.businessUnit;
            this.assignedTo = rowData.assignedTo;
            this.dateAuditDue = dateToFrmtDate(rowData.scheduledDate);
        }
    }

    clearHeaderInfo(thisScope?) {
        this.sequenceNumber = "";
        this.revision = null;
        this.auditType = "";
        this.auditStatus = "";
        this.businessUnit = "";
        this.assignedTo = "";
        this.dateAuditDue = "";
    }

    navigateToIdentification(params) {
        this.tipSharedService.uiRouter.stateService.go('app.auditprocess.auditidentification', params);
    }

    setRecord(record, scope) {
        this.setHeaderInfo(record);
        this.domain.setSelectedListRow(record);
        this.domain.setAuditIdentificationParams(record);
        this.domain.setAuditResultsParams("");
    }
}