// LINT_TAG B6EFE20AA5E672EFF23F26586FF3B54F09187C67BA71E0A94198129CE6A7500F
'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { SampleMethodListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/sampleMethodListRequestDTO.model';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { SkillLevelFindFormComponent } from '../../../common/findFormAngular/skillLevelFindForm/skillLevelFindForm.component';
import { ToolTypeFindFormComponent } from '../../../common/findFormAngular/toolTypeFindForm/toolTypeFindForm.component';
import { SampleMethodToSampleSizeDomain } from '../sampleMethodToSampleSize.domain';
import { SampleMethodToSampleSizeCommonController } from '../sampleMethodToSampleSizeCommon.controller';
import { SampleMethodToSampleSizeQueryService } from './sampleMethodToSampleSizeQuery.service';

@Component({
    selector: 'sample-method-to-sample-size-query',
    templateUrl: './sampleMethodToSampleSizeQuery.html'
})
export class SampleMethodToSampleSizeQuery extends SampleMethodToSampleSizeCommonController implements OnInit, OnDestroy {
    domain: SampleMethodToSampleSizeDomain;
    sampleMethodToSampleSizeQueryService: SampleMethodToSampleSizeQueryService;

    skillLevelFindFormComponent = new LazyLoadedChildHelper<SkillLevelFindFormComponent>();
    toolTypeFindFormComponent = new LazyLoadedChildHelper<ToolTypeFindFormComponent>();

    @ViewChild(SkillLevelFindFormComponent) set skillLevelFindFormComponentInit(e: SkillLevelFindFormComponent) {
        this.skillLevelFindFormComponent.componentSetter(e);
    }
    @ViewChild(ToolTypeFindFormComponent) set toolTypeFindFormComponentInit(e: ToolTypeFindFormComponent) {
        this.toolTypeFindFormComponent.componentSetter(e);
    }

    constructor(sampleMethodToSampleSizeQueryService: SampleMethodToSampleSizeQueryService, sampleMethodToSampleSizeDomain: SampleMethodToSampleSizeDomain, tipSharedService: TipSharedService) {
        super('sampleMethodToSampleSizeQuery', sampleMethodToSampleSizeDomain, tipSharedService);
        this.domain = sampleMethodToSampleSizeDomain;
        this.sampleMethodToSampleSizeQueryService = sampleMethodToSampleSizeQueryService;
        /* if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        } */
        this.domain.accessType = 'E';
        this.domain.screenReadOnly = this.domain.accessType != 'E';

       /*  $scope.$on('tip:logout', () => {
            $log.info("comminCrit tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        }); */
    }
    ngOnInit(): void {
        super.onInit();
    }
    ngOnDestroy(): void {
        // throw new Error('Method not implemented.');
        super.onDestroy();
    }
    activate() {
        super.activate();
    }

    queryOk() {
        let params: SampleMethodListRequestDTO = {
            "planCode":     this.domain.query.planCode,
            "planName":     this.domain.query.planName,
            "appliesToRi":  this.domain.query.appliesToRi ? this.domain.query.appliesToRi : null,
            "appliesToIp":  this.domain.query.appliesToIp ? this.domain.query.appliesToIp : null,
            "businessUnit": this.userData.businessUnit
        };
        this.sampleMethodToSampleSizeQueryService.getFullSampleMethodListForCodeMaintenance(params)
        .subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.firstLoad = true;
                this.domain.originalGridData = data.sampleMethodList;
                /* this.domain.sampleMethodListData = lodash.cloneDeep(this.domain.originalGridData);
                this.domain.currentSampleMethodGridResults = this.domain.sampleMethodListData; */
                this.domain.currentSelectedIndex = -1;
                this.domain.currentSelectedRecord = this.domain.originalGridData[0];
                this.navToListTab();
            }
        });
    }

    queryClear() {
        this.domain.query = {};
    }


}
