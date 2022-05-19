// LINT_TAG 9C73309066042FA47D3A8BED5D1A9B2CE346416D0E79E88B5C5DB9D2F1F3F96E
'use strict';
import template from './tmRoomSetupFormView.html-modified.js';
import controller from './tmRoomSetupFormView.controller';

let tmRoomSetupFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmRoomSetupFormViewComponent;
