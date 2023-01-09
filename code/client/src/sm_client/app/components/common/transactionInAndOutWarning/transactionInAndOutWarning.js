// LINT_TAG 14482A79A80F081451443D2EA092983095501120E46ADFC08F91C4CF76C92CC9
'use strict';
import angular from 'angular';
import transactionInAndOutWarningComponent from './transactionInAndOutWarning.component';

let transactionInAndOutWarningModule = angular.module('transactionInAndOutWarning', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable'
])
    .directive('tiptransactioninandoutwarning', transactionInAndOutWarningComponent);

export default transactionInAndOutWarningModule;