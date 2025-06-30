# Template Complexity Analysis
Generated: Sun Jun 29 22:14:39 CDT 2025

## High Complexity Files (Multiple nested directives)
./code/client/src/sm_client/app/components/temperatureControlledMaterial/tcmTransactionIn/tcmTransactionIn.html:       15 directives
./code/client/src/sm_client/app/components/temperatureControlledMaterial/inventoryMaster/inventory/inventory.html:       15 directives
./code/client/src/sm_client/app/components/temperatureControlledMaterial/imSetup/validation/validation.html:        8 directives
./code/client/src/sm_client/app/components/temperatureControlledMaterial/tcmTransactionOut/tcmTransactionOut.html:        8 directives
./code/client/src/sm_client/app/components/temperatureControlledMaterial/imProcess/materialAllocation/materialAllocation.html:        8 directives
./code/client/src/sm_client/app/components/snTestInspectionTracebleConfigMaintenance/traceableBOM/traceableBOM.html:       11 directives
./code/client/src/sm_client/app/components/nonconformance/ncAdministration/ncTypeSetup/ncTypeSetupPopup/ncTypeSetupPopup.html:        7 directives
./code/client/src/sm_client/app/components/nonconformance/ncAdministration/ncTypeSetup/ncTypeSetupNotifications/ncTypeSetupEscalation/ncTypeSetupEscalation.html:        8 directives
./code/client/src/sm_client/app/components/nonconformance/ncAdministration/ncTypeSetup/ncTypeSetupValidation/ncTypeSetupValidation.html:       11 directives
./code/client/src/sm_client/app/components/nonconformance/ncAdministration/ncTypeSetup/ncTypeSetupActivation/ncTypeSetupActivationAutoAssign/ncTypeSetupActivationAutoAssign.html:       10 directives
./code/client/src/sm_client/app/components/nonconformance/ncAdministration/ncTypeSetup/ncTypeSetupActivation/ncTypeSetupActivationGeneral/ncTypeSetupActivationGeneral.html:        5 directives
./code/client/src/sm_client/app/components/nonconformance/ncAdministration/ncReports/ncReportsPareto/ncReportsPareto.html:       32 directives
./code/client/src/sm_client/app/components/nonconformance/ncAdministration/ncReports/ncNcToCaRelation/ncNcToCaRelation.html:        5 directives
./code/client/src/sm_client/app/components/nonconformance/ncAdministration/ncReports/ncDailyActivityLog/ncDailyActivityLog.html:        9 directives
./code/client/src/sm_client/app/components/nonconformance/ncAdministration/ncReports/ncReportsHistory/ncReportsHistory.html:       28 directives
./code/client/src/sm_client/app/components/nonconformance/ncAdministration/ncReports/ncReportsListing/ncReportsListing.html:       28 directives
./code/client/src/sm_client/app/components/nonconformance/ncAdministration/ncReports/ncReportsAging/ncReportsAging.html:       28 directives
./code/client/src/sm_client/app/components/nonconformance/ncAdministration/ncGeneral/ncTaskPlanTemplate/ncTaskPlanTemplateFormView/ncTaskPlanTemplateFormView.html:        6 directives
./code/client/src/sm_client/app/components/nonconformance/ncList.html:       10 directives
./code/client/src/sm_client/app/components/nonconformance/ncIdentification/ncIdentification.html:       46 directives

## Complex *ngFor Patterns
./code/client/src/sm_client/app/components/nonconformance/ncAdministration/ncReports/ncReports.html:                                <option *ngFor="let obj of getDownloadOptions(); trackBy: trackTabBy" [value]="obj.value">{{obj.text}}</option></select>
./code/client/src/sm_client/app/components/nonconformance/ncAdministration/ncReports/ncReportsPareto/ncReportsPareto.html:                                    <option *ngFor="let obj of getNcStatus(); trackBy: trackTabBy" [value]="obj.value">{{obj.text}}</option></select>
./code/client/src/sm_client/app/components/nonconformance/ncAdministration/ncReports/ncReportsHistory/ncReportsHistory.html:                                    <option *ngFor="let obj of getNcStatus(); trackBy: trackTabBy" [value]="obj.value">{{obj.text}}</option></select>
./code/client/src/sm_client/app/components/nonconformance/ncAdministration/ncReports/ncReportsListing/ncReportsListing.html:                                    <option *ngFor="let obj of getNcStatus(); trackBy: trackTabBy" [value]="obj.value">{{obj.text}}</option></select>
./code/client/src/sm_client/app/components/nonconformance/ncAdministration/ncReports/ncReportsAging/ncReportsAging.html:                                    <option *ngFor="let obj of getNcStatus(); trackBy: trackTabBy" [value]="obj.value">{{obj.text}}</option></select>
./code/client/src/sm_client/app/components/smart-search/smart-search.component.html:          *ngFor="let item of history; trackBy: trackByHistoryId"
./code/client/src/sm_client/app/components/smart-search/smart-search.component.html:          *ngFor="let example of exampleQueries; trackBy: trackByExample"
./code/client/src/sm_client/app/components/smart-search/smart-search.html:            *ngFor="let example of exampleQueries; trackBy: function(index) { return index }" 
./code/client/src/sm_client/app/components/smart-search/smart-search.html:            *ngFor="let query of recentQueries; trackBy: function(index) { return index }"
./code/client/src/sm_client/app/components/caVoid/caVoidQuery/caVoidQuery.html:            <div class="{'form-group  col-xs-12 col-sm-6 col-md-4 col-lg-3': element.isVisible}" *ngFor="let element of criticalView; let i = index">
./code/client/src/sm_client/app/components/caVoid/caVoidFormView/caVoidFormView.html:            <div class="{'form-group  col-xs-12 col-sm-6 col-md-4 col-lg-3': element.isVisible}" *ngFor="let element of criticalView; let i = index">
./code/client/src/sm_client/app/components/ncVoid/ncVoidFormView/ncVoidFormView.html:                    <div class="{'form-group  col-xs-12 col-sm-6 col-md-4 col-lg-3': element.isVisible}" *ngFor="let element of criticalView; let i = index;">
./code/client/src/sm_client/app/components/ncVoid/ncVoidFormView/ncVoidFormView.html:                    <div class="{'form-group  col-xs-12 col-sm-6 col-md-4 col-lg-3': element.isVisible}" *ngFor="let element of standardView; let i = index;">
./code/client/src/sm_client/app/components/ncVoid/ncVoidQuery/ncVoidQuery.html:        <div class="{'form-group  col-xs-12 col-sm-6 col-md-4 col-lg-3': element.isVisible}" *ngFor="let element of criticalView; let i = index">
./code/client/src/sm_client/app/components/accessControl/acAdministration/acProductSetup/importExportBuSettings/importExportBuSettings.html:                    <div *ngFor="let element of defaultView; let i = index">

## Nested Structural Directives (Requires careful migration)
./code/client/src/sm_client/app/components/codeMaintenance/dataSegment/dataSegmentDetail/dataSegmentDetail.html

## Files with *ngIf else patterns
./code/client/src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component.html:        <ng-container *ngIf="sortableOptions != null; else withoutSortableTemplate">
./code/client/src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui-drop-down/tip-qa-ui-drop-down.html:<ng-container *ngIf="!multiple; else mutipleSelection">
./code/client/src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui-drop-down/tip-qa-ui-drop-down.html:        <ng-container *ngIf="dropDownHasGroups(); else optionTemplate">
./code/client/src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui-drop-down/tip-qa-ui-drop-down.html:        <ng-container *ngIf="dropDownHasGroups(); else optionTemplate">
