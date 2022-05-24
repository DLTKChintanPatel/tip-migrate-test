// LINT_TAG FDC6CE3F187C1913DDED94AFA0DBD33E36A34FC71311D06331B5F60A14A1DB86
'use strict';
import template from './causeCode.html-modified.js';
import controller from './causeCode.controller';

let causeCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default causeCodeComponent;