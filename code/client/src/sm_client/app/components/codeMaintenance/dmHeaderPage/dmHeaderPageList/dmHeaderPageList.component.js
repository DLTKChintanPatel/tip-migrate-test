// LINT_TAG 9554A38496A6A1F20F1D9A1A8A97EF38C0B2A17F433C2D2490B1AA97B7C96457
'use strict';
import template from './dmHeaderPageList.html!text';
import controller from './dmHeaderPageList.controller';

let dmHeaderPageListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dmHeaderPageListComponent;
