import BaseComponentController from '../../../baseComponent.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TmClassSchedulingDomain } from './tmClassSchedulingAngular.domain';
import { TmClassSchedulingService } from './tmClassScheduling.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { MESSAGE_DIALOG_BOX } from '../../../common/enums-angular';
import lodash from 'lodash';
import { PersonnelToDeptNumRequestDTO } from 'src/sm_client/app/common/dataservice/dto/personnelToDeptNumRequestDTO.model';

export class TmClassSchedulingCommonController extends BaseComponentController {
    angularDataService: AngularDataService;

    constructor(public name: string, public domain: TmClassSchedulingDomain, public tmClassSchedulingService: TmClassSchedulingService,  public tipSharedService: TipSharedService) {
        super(name, tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);
        this.angularDataService = tipSharedService.angularDataService;
    }

    showMessageBox(msg: string, decision: string): Promise<string> {
        return this.tipSharedService.messageDialogBoxAngularService.show(this.getVariMessage(msg), decision);
    }

    navToListTab() {
        this.tipSharedService.uiRouter.stateService.go('app.trainingmanagement.tmclassscheduling.classschedulinglist');
    }

    navToQueryTab() {
        this.tipSharedService.uiRouter.stateService.go('app.trainingmanagement.tmclassscheduling.classschedulingquery');
    }

    navToFormViewTab() {
        this.tipSharedService.uiRouter.stateService.go('app.trainingmanagement.tmclassscheduling.tmclass');
    }

    getInstructorsDeptNum() {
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
}