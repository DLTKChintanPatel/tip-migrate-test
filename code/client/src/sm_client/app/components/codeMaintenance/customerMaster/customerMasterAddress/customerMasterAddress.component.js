// LINT_TAG 1837BD8571D579414605AB12EF38003302ACC5814603FC2EA74AE27B7935E6DF
'use strict';
import template from './customerMasterAddress.html!text';
import controller from './customerMasterAddress.controller';

let customerMasterAddressComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default customerMasterAddressComponent;
