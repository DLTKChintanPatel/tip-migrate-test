// LINT_TAG 3E4E66BE771E293FEC4CBF53F1C08958A44D50CD44EE06B227838DE2399F5263
'use strict';
import template from './masterDataModule.html-modified.js';
import controller from './masterDataModule.controller';

let masterDataModuleComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
            lang: '=',
            fieldname: '=',
			pagescope: '='
		},
		bindToController: true
	};
};

export default masterDataModuleComponent;
