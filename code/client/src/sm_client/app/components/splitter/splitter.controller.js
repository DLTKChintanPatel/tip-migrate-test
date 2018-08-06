'use strict'

class SplitterController {
    constructor($scope) {
        this.Scope = $scope;
        this.Scope.panes = [];
    }

    addPane(pane) {
        if (this.Scope.panes.length > 1) 
            throw 'splitters can only have two panes';
          pane.elem[0].setAttribute("id", this.Scope.id + "_" + "pane" + "_" + this.Scope.panes.length);
          this.Scope.panes.push(pane);
          return this.Scope.panes.length;
    }
}

export default SplitterController;