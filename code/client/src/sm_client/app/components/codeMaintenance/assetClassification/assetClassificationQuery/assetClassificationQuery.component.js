// LINT_TAG 16DD551FD13118805A10259664EC76C1E45C4362169C545A90D063FD3C5F720C
'use strict';
import template from './assetClassificationQuery.html-modified.js';
import controller from './assetClassificationQuery.controller';

let assetClassificationQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default assetClassificationQueryComponent;
