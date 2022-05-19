'use strict';

import template from './receivingQuality.html-modified.js';
import controller from './receivingQuality.controller';

let receivingQualityComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default receivingQualityComponent;