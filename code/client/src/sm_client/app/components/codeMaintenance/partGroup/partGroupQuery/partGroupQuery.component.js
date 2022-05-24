// LINT_TAG 15664046BBB4C85BD9989A69B6C6EC8C713E14423F9B8D5B9A3DAFBB16CF13C
'use strict';
import template from './partGroupQuery.html-modified.js';
import controller from './partGroupQuery.controller';

let partGroupQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default partGroupQueryComponent;
