// LINT_TAG A0D84580F4ED2C9FB3209EB7E9B03363309A4AA13C83CBB38C47E0DC2B7192D2
'use strict';
import template from './defectCode.html-modified.js';
import controller from './defectCode.controller';

let defectCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default defectCodeComponent;