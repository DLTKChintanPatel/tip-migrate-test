// LINT_TAG 6A064BB74AE18CFF599F9022F4DCA33E4BAC5E8949043100BC11824D00866E9
'use strict';

import template from './dmCategoryFormView.html!text';
import controller from './dmCategoryFormView.controller';

let dmCategoryFormViewComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default dmCategoryFormViewComponent;