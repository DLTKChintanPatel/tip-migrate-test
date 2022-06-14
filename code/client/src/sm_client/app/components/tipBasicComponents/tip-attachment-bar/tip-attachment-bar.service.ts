import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import lodash from 'lodash'
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import Enums from '../../common/enums';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';

@Injectable({
  providedIn: 'root'
})
export class TipAttachmentBarService {
  enums = new Enums();
  constructor(private http: HttpClient, private dataService: DataService, private angularDataService: AngularDataService, private messageDialogBoxService: MessageDialogBoxService) { 
  }

  getBaseApiUrl() {
    return this.dataService.API_BASE_URL;
  }

  getAttachmentList(queryData) {
    let url = this.getBaseApiUrl() + "getAttachmentList";
    let queryJson = JSON.stringify(queryData);
    return this.http.put<any[]>(url, queryJson, { observe: 'response' })
  }

  loadDmAttachment(attachment, authenticated) {
    let params = {
      "dmsn": attachment.dmsn,
      "isForAttachmentBar": 'T',
      "businessUnit": attachment.dmsnBusinessUnit,
      "authenticated": authenticated,
    };
    return this.dataService.retriveDMDocuments(params).then(data => {
      if (data.data.resultList && attachment.docRev) {
        data.data.resultList = data.data.resultList.filter(item => item.docRev == attachment.docRev);
      }
      if (data.data.resultList && data.data.resultList.length > 0) {
        data.data.resultList.sort(this.compareDocRevs);
        let attachmentExtra = lodash.cloneDeep(attachment);
        attachmentExtra.dmStatus = data.data.resultList[0].dmStatus;
        attachmentExtra.docSuperseded = data.data.resultList[0].docSuperseded;
        attachmentExtra.latestDmStatus = data.data.resultList[0].latestDmStatus;
        attachmentExtra.isDmTemplate = data.data.resultList[0].isFillInTemplate == 'T';
        attachmentExtra.filenameShort = data.data.resultList[0].filename;
        attachmentExtra.docRev = data.data.resultList[0].docRev;
        attachmentExtra.docTitle = data.data.resultList[0].docTitle;
        attachmentExtra.documentRevision = data.data.resultList[0].documentRevision;
        attachmentExtra.documentIdentifier = data.data.resultList[0].documentIdentifier;
        if (data.data.resultList[0].filename || data.data.resultList[0].dmStatus == 'REL') {
          attachmentExtra.filename = data.data.resultList[0].filename;
        }
        return [attachmentExtra];
      } else {
        return [];
      }
    });
  }

  compareDocRevs(a, b) {
    let partsA = this.parseDocRev(a.docRev);
    let partsB = this.parseDocRev(b.docRev);
    if (partsA.major < partsB.major) {
      return 1;
    } else if (partsA.major > partsB.major) {
      return -1;
    } else if (partsA.minor < partsB.minor) {
      return 1;
    } else if (partsA.minor > partsB.minor) {
      return -1;
    } else {
      return 0;
    }
  }

  parseDocRev(docRev) {
    let intLen = 0;
    let charCodeZero = '0'.charCodeAt(0);
    let charCodeNine = '0'.charCodeAt(0);
    for (let i = 0; i < docRev.length; i++) {
      let charCode = docRev.charCodeAt(i);
      if (charCode >= charCodeZero && charCode <= charCodeNine) {
        intLen = i + 1;
      } else {
        break;
      }
    }
    if (intLen > 0) {
      return { "major": parseInt(docRev.substring(0, intLen)), "minor": docRev.substring(intLen, docRev.length) };
    } else {
      return { "major": 0, "minor": docRev };
    }
  }

  linkUrl(params) {
    //var jsonData = JSON.stringify(attachmentUploadDTO);
    var jsonData = JSON.stringify(params);

    var url = this.getBaseApiUrl() + "updateAttachment";

    return this.http.put<any>(url, jsonData, { observe: "response" })
      .toPromise()
      .then(function (response) {
        if (response.body.attachmentGrp != null && response.body.attachmentGrp > 0) {
          return response.body;
        }
        throw response.body.message
      });
  }

  redirectToUrl(attachment, vari) {
    if (attachment.filename.indexOf('http://') === 0 || attachment.filename.indexOf('https://') === 0 || attachment.filename.indexOf('ftp://') === 0) {
        window.open(attachment.filename);
    } else {
      this.copyToClipboard(attachment, vari);
    }
  }

  copyToClipboard(attachment, vari) {
    let textArea = document.createElement("textarea");
    document.body.appendChild(textArea);
    let filename = attachment.filename;
    if (!filename.includes('file:///')) {
        filename = `file:///${filename}`;
    }
    textArea.value = filename;
    textArea.focus();
    textArea.select();
    document.execCommand("copy");
    document.body.removeChild(textArea);

    this.messageDialogBoxService.show(filename, this.enums.MESSAGE_DIALOG_BOX.OK, vari[0].PATH_COPIED_TO_CLIPBOARD + ":");
  }
}
