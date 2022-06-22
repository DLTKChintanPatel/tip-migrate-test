import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../findForm/findFormGrid/findFormGrid.utils';
import DataService from '../../../../common/dataservice/dataService';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { FindFormGridInfo } from '../findForm/findForm.types';
import { FindFormComponent } from '../findForm/findForm.component';
import { FindFormGridComponent } from '../findForm/findFormGrid/findFormGrid.component';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { DMDocumentDTO } from 'src/sm_client/app/common/dataservice/dto/dmDocumentDTO.model';

@Component({
    selector: 'tip-dm-document-find-form',
    templateUrl: './dmDocumentFindForm.html'
})

export class DmDocumentFindFormComponent implements OnInit {
    @Input() lang: any;
    @Output() onOkClicked = new EventEmitter<DMDocumentDTO[]>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    dataService: DataService;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<any> = {};
    findFillInTemplates: boolean = false; // To check whether the should show Template
    @ViewChild(FindFormComponent) findFormComponent: FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent: FindFormGridComponent;

    constructor(dataService: DataService, messageDialogBoxService: MessageDialogBoxService, angularDataService: AngularDataService) {
        this.findFormData = {}
        this.dataService = dataService;
        this.userData = dataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
    }

    ngOnInit(): void {
        this.prepareGridInfo()
    }

    prepareGridInfo() {
        this.gridInfo = {
            "gridContainer": 'dmDocumentFindFormGridContainer',
            "gridConfig": new FindFormGridUtils().getDefaultFindFormGridConfig(
                this.gridInfo.gridContainer,
                this.getGridColumns(),
                this.multiSelect, this.clickOK.bind(this)
            ),
            "gridData": []
        }
    }

    getGridColumns() {
        // Add grid columns here
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'findFormValue',
                "caption": this.lang.FIND_FORM_FIELD
            }
        ];

        return columns;
    }

    queryFindFormData() {
        // Add query method here
        this.gridInfo.gridData = [{ 'findFormValue': this.findFormData.findFormValue }];
        this.findFormComponent.navigateToListTab();
    }

    mockData(): DMDocumentDTO[] { // TODO: remove once final implementation is done
        if(this.findFillInTemplates) {
            return [{"dmsn":214,"revision":5,"docTitle":"AC00001072_NC Process Report (27)","docRev":"1A","filename":"AC00001072_NC Process Report (27).pdf","dmCategory":null,"dmTypeCode":"TEST","dmReferenceDoc":null,"factoryCode":null,"location":null,"dmrsn":253,"businessUnit":"PRD","dmStatus":"REL","documentIdentifier":null,"parentDocument":null,"documentRevision":null,"whoResp":null,"docAuthor":null,"owner":null,"deptNumber":null,"docSuperseded":null,"docReviewDate":null,"dateCreate":null,"contract":null,"project":null,"priorityRating":null,"dateReleased":null,"documentStoredAs":null,"programCode":null,"receiverNum":null,"releasedFileName":"AC00001072_NC Process Report (27).pdf"},{"dmsn":633,"revision":4,"docTitle":null,"docRev":"1A","filename":"C30PCV.txt","dmCategory":null,"dmTypeCode":"AM","dmReferenceDoc":null,"factoryCode":null,"location":null,"dmrsn":746,"businessUnit":"PRD","dmStatus":"REL","documentIdentifier":null,"parentDocument":null,"documentRevision":null,"whoResp":null,"docAuthor":null,"owner":null,"deptNumber":null,"docSuperseded":null,"docReviewDate":null,"dateCreate":null,"contract":null,"project":null,"priorityRating":null,"dateReleased":null,"documentStoredAs":null,"programCode":null,"receiverNum":null,"releasedFileName":"C30PCV.txt"},{"dmsn":634,"revision":5,"docTitle":"CGHPK","docRev":"1A","filename":"2Y4P1S.txt","dmCategory":null,"dmTypeCode":"AM","dmReferenceDoc":null,"factoryCode":null,"location":null,"dmrsn":747,"businessUnit":"PRD","dmStatus":"REL","documentIdentifier":null,"parentDocument":null,"documentRevision":null,"whoResp":null,"docAuthor":null,"owner":null,"deptNumber":null,"docSuperseded":null,"docReviewDate":null,"dateCreate":null,"contract":null,"project":null,"priorityRating":null,"dateReleased":null,"documentStoredAs":null,"programCode":null,"receiverNum":null,"releasedFileName":"2Y4P1S.txt"},{"dmsn":671,"revision":5,"docTitle":null,"docRev":"1A","filename":"GPOIHB.txt","dmCategory":null,"dmTypeCode":"AM","dmReferenceDoc":null,"factoryCode":null,"location":null,"dmrsn":785,"businessUnit":"PRD","dmStatus":"REL","documentIdentifier":null,"parentDocument":null,"documentRevision":null,"whoResp":null,"docAuthor":null,"owner":null,"deptNumber":null,"docSuperseded":null,"docReviewDate":null,"dateCreate":null,"contract":null,"project":null,"priorityRating":null,"dateReleased":null,"documentStoredAs":null,"programCode":null,"receiverNum":null,"releasedFileName":"GPOIHB.txt"},{"dmsn":672,"revision":4,"docTitle":"TBDK0","docRev":"1A","filename":"MEUCH0.txt","dmCategory":null,"dmTypeCode":"AM","dmReferenceDoc":null,"factoryCode":null,"location":null,"dmrsn":786,"businessUnit":"PRD","dmStatus":"REL","documentIdentifier":null,"parentDocument":null,"documentRevision":null,"whoResp":null,"docAuthor":null,"owner":null,"deptNumber":null,"docSuperseded":null,"docReviewDate":null,"dateCreate":null,"contract":null,"project":null,"priorityRating":null,"dateReleased":null,"documentStoredAs":null,"programCode":null,"receiverNum":null,"releasedFileName":"MEUCH0.txt"}];
        }
        return [{"dmsn":214,"revision":5,"docTitle":"AC00001072_NC Process Report (27)","docRev":"1A","filename":"AC00001072_NC Process Report (27).pdf","dmCategory":null,"dmTypeCode":"TEST","dmReferenceDoc":null,"factoryCode":null,"location":null,"dmrsn":253,"businessUnit":"PRD","dmStatus":"REL","documentIdentifier":null,"parentDocument":null,"documentRevision":null,"whoResp":null,"docAuthor":null,"owner":null,"deptNumber":null,"docSuperseded":null,"docReviewDate":null,"dateCreate":null,"contract":null,"project":null,"priorityRating":null,"dateReleased":null,"documentStoredAs":null,"programCode":null,"receiverNum":null,"releasedFileName":"AC00001072_NC Process Report (27).pdf"},{"dmsn":84,"revision":7,"docTitle":"ge_icon","docRev":"1A","filename":"Capture.GIF","dmCategory":null,"dmTypeCode":"TEST","dmReferenceDoc":null,"factoryCode":null,"location":null,"dmrsn":94,"businessUnit":"PRD","dmStatus":"REL","documentIdentifier":null,"parentDocument":null,"documentRevision":null,"whoResp":null,"docAuthor":null,"owner":null,"deptNumber":null,"docSuperseded":null,"docReviewDate":null,"dateCreate":null,"contract":null,"project":null,"priorityRating":null,"dateReleased":null,"documentStoredAs":null,"programCode":null,"receiverNum":null,"releasedFileName":"Capture.GIF"},{"dmsn":89,"revision":27,"docTitle":"from","docRev":"3A","filename":"demo3.rtf","dmCategory":null,"dmTypeCode":"TEST","dmReferenceDoc":null,"factoryCode":null,"location":null,"dmrsn":99,"businessUnit":"PRD","dmStatus":"REL","documentIdentifier":null,"parentDocument":null,"documentRevision":null,"whoResp":null,"docAuthor":null,"owner":null,"deptNumber":null,"docSuperseded":null,"docReviewDate":null,"dateCreate":null,"contract":null,"project":null,"priorityRating":null,"dateReleased":null,"documentStoredAs":null,"programCode":null,"receiverNum":null,"releasedFileName":"demo3.rtf"},{"dmsn":91,"revision":4,"docTitle":"haybale","docRev":"1A","filename":"53D75170 - Copy - Copy.PNG","dmCategory":null,"dmTypeCode":"TEST","dmReferenceDoc":null,"factoryCode":null,"location":null,"dmrsn":103,"businessUnit":"PRD","dmStatus":"REL","documentIdentifier":null,"parentDocument":null,"documentRevision":null,"whoResp":null,"docAuthor":null,"owner":null,"deptNumber":null,"docSuperseded":null,"docReviewDate":null,"dateCreate":null,"contract":null,"project":null,"priorityRating":null,"dateReleased":null,"documentStoredAs":null,"programCode":null,"receiverNum":null,"releasedFileName":"53D75170 - Copy - Copy.PNG"},{"dmsn":92,"revision":5,"docTitle":"testing_again","docRev":"1A","filename":"9AC1F180.PNG","dmCategory":null,"dmTypeCode":"TEST","dmReferenceDoc":null,"factoryCode":null,"location":null,"dmrsn":104,"businessUnit":"PRD","dmStatus":"REL","documentIdentifier":null,"parentDocument":null,"documentRevision":null,"whoResp":null,"docAuthor":null,"owner":null,"deptNumber":null,"docSuperseded":null,"docReviewDate":null,"dateCreate":null,"contract":null,"project":null,"priorityRating":null,"dateReleased":null,"documentStoredAs":null,"programCode":null,"receiverNum":null,"releasedFileName":"9AC1F180.PNG"}];
    }

    clickOK() {
        // TODO: uncomment the following line
        // this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows())
        
        // TODO: For mock purpose only
        this.onOkClicked.emit(this.mockData().filter(r => (r.dmsn + '') == this.findFormData.findFormValue));
        this.findFormComponent.hideFindForm();
    }

    clickCancel() {
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
    }

    showFindForm(findFillInTemplates: boolean, multiSelect?: boolean) {
        this.findFillInTemplates = findFillInTemplates;
        this.multiSelect = multiSelect ? multiSelect : false;
        this.findFormComponent.showFindForm();
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }
}

type FindFormDataType = {
    findFormValue?: string;
}