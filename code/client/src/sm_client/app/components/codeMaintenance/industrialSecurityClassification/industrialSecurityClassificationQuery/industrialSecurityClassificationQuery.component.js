// LINT_TAG 5267F29A26FEE67BC883C5B17552C8F5A8753E0113A6C34374613A7392E3B2E6
'use strict';
import template from './industrialSecurityClassificationQuery.html-modified.js';
import controller from './industrialSecurityClassificationQuery.controller';

let industrialSecurityClassificationQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default industrialSecurityClassificationQueryComponent;
