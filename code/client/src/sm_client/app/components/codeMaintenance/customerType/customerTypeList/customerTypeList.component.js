// LINT_TAG FB9B4F1439B3268CBA1851CBDD8F857FA45C361C3AAE5D341BEFB554C68BAD58
'use strict';
import template from './customerTypeList.html!text';
import controller from './customerTypeList.controller';

let customerTypeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default customerTypeListComponent;
