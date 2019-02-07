// LINT_TAG A6BE1A5D7A60FF3915669BE8B54A5E4D724704F97DECAB009AD19C05FCBD63FC
'use strict';

import template from './traceableElementTransactionsFormView.html!text';
import controller from './traceableElementTransactionsFormView.controller';

let traceableElementTransactionsFormViewComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default traceableElementTransactionsFormViewComponent;
