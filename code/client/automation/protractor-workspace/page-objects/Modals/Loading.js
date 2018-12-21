var LoadingModal = function() {
    var self = this;
    //If the loading modal is NOT displayed it's class attribute will have "dx-state-invisible"
    self.scope = $('div#myLoadPanel');

    self.isDoneLoading = function() {
        return new Promise(function(resolve,reject) {
            self.scope.getAttribute('class').then(function(classes) {
                classes.includes('dx-state-invisible') ? resolve() : reject();
            });
        });
    };
}
module.exports = new LoadingModal();