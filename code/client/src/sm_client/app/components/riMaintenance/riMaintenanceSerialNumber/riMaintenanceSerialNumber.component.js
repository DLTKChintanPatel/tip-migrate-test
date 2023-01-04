// LINT_TAG A904E78A85C94410331901AB9222059ABC0DBAFA560276EDEEC9C4BF72CA20DB
'use strict';
import template from './riMaintenanceSerialNumber.html-modified.js';
import controller from './riMaintenanceSerialNumber.controller';

let riMaintenanceSerialNumberComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
			parentscope: '=',
			saveevent: '@',
			confirmModalYesEvent: '@',
			confirmModalNoEvent: '@',
			warningModalOkEvent: '@'
		},
		bindToController: true
	};
};

export default riMaintenanceSerialNumberComponent;
