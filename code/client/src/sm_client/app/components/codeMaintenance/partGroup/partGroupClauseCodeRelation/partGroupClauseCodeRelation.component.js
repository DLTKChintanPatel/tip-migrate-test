// LINT_TAG 20B601FF2665882D6A906D42F3ADB80B55A334C6D6D8263CC19A9DA5CBBB984C
'use strict';

import template from './partGroupClauseCodeRelation.html-modified.js';
import controller from './partGroupClauseCodeRelation.controller';

let partGroupClauseCodeRelationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default partGroupClauseCodeRelationComponent;
