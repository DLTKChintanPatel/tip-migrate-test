import lodash from 'lodash';
import BaseComponentController from '../../../baseComponent.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TmClassScheduleRecord, TmClassSchedulingDomain } from './tmClassSchedulingAngular.domain';
import { TmClassSchedulingService } from './tmClassScheduling.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { MESSAGE_DIALOG_BOX } from '../../../common/enums-angular';
import { PersonnelToDeptNumRequestDTO } from 'src/sm_client/app/common/dataservice/dto/personnelToDeptNumRequestDTO.model';
import { frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';

export class TmClassSchedulingCommonController extends BaseComponentController {
    angularDataService: AngularDataService;

    constructor(public name: string, public domain: TmClassSchedulingDomain, public tmClassSchedulingService: TmClassSchedulingService,  public tipSharedService: TipSharedService) {
        super(name, tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);
        this.angularDataService = tipSharedService.angularDataService;
    }

    isScreenReadOnly(): boolean {
        let isReadOnly: boolean = false;
        if (this.domain.accessType != 'E' || !this.domain.currentSelectedRecord || this.domain.currentSelectedRecord.RStatus != 'A' || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit) {
            isReadOnly = true;
        }
        ////need to check screen specific access type
        if ((this.name === 'tmClass' && this.domain.classAccessType != 'E') || (this.name === 'tmScheduling' && this.domain.schedulingAccessType != 'E')) {
            isReadOnly = true;
        }

        return isReadOnly;
    }

    showMessageBox(msg: string, decision: string): Promise<string> {
        return this.tipSharedService.messageDialogBoxAngularService.show(this.getVariMessage(msg), decision);
    }

    navToListTab(): void {
        this.tipSharedService.uiRouter.stateService.go('app.trainingmanagement.tmclassscheduling.classschedulinglist');
    }

    navToQueryTab(): void {
        this.tipSharedService.uiRouter.stateService.go('app.trainingmanagement.tmclassscheduling.classschedulingquery');
    }

    navToFormViewTab(): void {
        this.tipSharedService.uiRouter.stateService.go('app.trainingmanagement.tmclassscheduling.tmclass');
    }

    getInstructorsDeptNum(): void {
        this.domain.deptNumList = [];
        if (this.domain.currentSelectedRecord) {
            let params: PersonnelToDeptNumRequestDTO = {
                "personnelId":  this.domain.currentSelectedRecord.instructorId,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit,
            };
            this.tmClassSchedulingService.getPersonnelIdDeptNum(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.deptNumList = data.deptNumList ? data.deptNumList : [];
                    this.domain.deptNumList.forEach(deptNum => {
                        deptNum = lodash.toUpper(deptNum);
                    });
                }
            });
        }
    }

    convertDate(record: TmClassScheduleRecord): void {
        if (record) {
            record.plannedStartDate = frmtDateToDate(record.plannedStartDate);
            record.plannedEndDate = frmtDateToDate(record.plannedEndDate);
            record.dateCompleted = frmtDateToDate(record.dateCompleted);
            // record.dateModified = frmtDateToDate(record.dateModified);
        }
    }
}