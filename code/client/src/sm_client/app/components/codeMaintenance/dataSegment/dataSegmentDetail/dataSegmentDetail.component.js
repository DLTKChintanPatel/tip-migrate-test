// LINT_TAG BFEEA6432E874BCC554B34D6200C84206B296E108CEA7D3ADC4D891E18EAB002
'use strict';
import template from './dataSegmentDetail.html-modified.js';
import controller from './dataSegmentDetail.controller';

let dataSegmentDetailComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dataSegmentDetailComponent;
