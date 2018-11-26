// LINT_TAG 539E72E9307D1543D8291BA4FB20C338E67DF27C68A6299AB3FD6DD7CEB120F9
'use strict';

import template from './dmVoidDocumentList.html!text';
import controller from './dmVoidDocumentList.controller';

let dmVoidDocumentListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default dmVoidDocumentListComponent;