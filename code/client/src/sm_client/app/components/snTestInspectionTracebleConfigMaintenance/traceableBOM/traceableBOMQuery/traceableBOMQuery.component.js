// LINT_TAG FA39762A3199B2F55BC87F4DC1EC50659307E87F302E794370485EFE9DA51A32
'use strict';
import template from './traceableBOMQuery.html!text';
import controller from './traceableBOMQuery.controller';

let TraceableBOMQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default TraceableBOMQueryComponent;
