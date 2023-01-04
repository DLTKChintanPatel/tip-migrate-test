'use strict';
import template from './smPartCertification.html-modified.js';
import controller from './smPartCertification.controller';

let smPartCertification = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default smPartCertification;
