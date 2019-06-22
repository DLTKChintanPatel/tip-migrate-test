'use strict';
import template from './purchasingDetail.html!text';
import controller from './purchasingDetail.controller';

let purchasingDetailComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default purchasingDetailComponent;