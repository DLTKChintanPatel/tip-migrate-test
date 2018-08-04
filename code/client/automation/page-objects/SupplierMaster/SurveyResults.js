//Survey Results Tab of Supplier Master page
var supplierMaster = requirePO('SupplierMaster');
var SurveyResults = function () {
    var self = this;
    self.parent = supplierMaster;
    self.name = self.parent.name + ".SurveyResults";
    self.link = self.parent.surveyResultsTab;
    self.url = self.parent.surveyResultsUrl;
    self.scope = self.parent.scope.$('smsurveyresults');

    self.dateLastSurveyedField = self.scope.$('input#surveyLast');
    self.dateSurveyDueField = self.scope.$('input#surveyNext');
    self.surveyTypeField = self.scope.$('input#surveyType');
    self.surveyRequiredField = self.scope.$('input#surveyReq');
    self.surveyByField = self.scope.$('input#surveyBy');
    self.dateFollowUpDueField = self.scope.$('input#sfollowDue');
    self.dateFollowUpCompletedField = self.scope.$('input#sfollowDone');
    self.surveyApprovalClassField = self.scope.$('input#appClass');
    self.sequenceNumberField = self.scope.$('input#amsn');
    self.percentOfMaxWeightedScoreField = self.scope.$('input#pcntMaxWeighted');
    self.percentOfQualityPassedField = self.scope.$('input#pcntPassed');

    self.certifiedSupplierCheckbox = self.scope.$('input#certificationFlag');

    self.commentsBox = self.scope.$('div.slimAttachmentBar');
};
module.exports = new SurveyResults();