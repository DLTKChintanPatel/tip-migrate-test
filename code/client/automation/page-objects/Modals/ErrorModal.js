var ErrorModal = function() {
    var self = this;
    self.scope = $('div#warningMess');
    self.errorBody = self.scope.$('div.modal-body');
    self.okButton = self.scope.$('button[ng-click="vm.processError()"]');

    self.getError = function() {
        return self.errorBody.getAttribute('innerText').then(function(text) {
            return text.trim();
        });
    };
}
module.exports = new ErrorModal();