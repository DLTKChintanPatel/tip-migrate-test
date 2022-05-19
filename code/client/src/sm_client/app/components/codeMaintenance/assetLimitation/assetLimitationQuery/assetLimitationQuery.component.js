// LINT_TAG 8F1CD3F27B57138A2292B4EE83220721E12E77BB9ED41FAEE1F119A1FAAB9173
'use strict';
import template from './assetLimitationQuery.html-modified.js';
import controller from './assetLimitationQuery.controller';

let assetLimitationQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default assetLimitationQueryComponent;
