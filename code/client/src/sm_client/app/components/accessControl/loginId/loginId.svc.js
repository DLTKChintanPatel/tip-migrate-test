// LINT_TAG FC04229C228D75997FEF631EC3F12A48D4529F3CEFA3DFAA7C7124104D8055BD
'use strict';

class LoginIdService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    addSupplierAccess(newSupplierAccessList) {
        const promises = newSupplierAccessList.map(supplierAccess => {
            return this.dataService.addLoginIdSupplierAccess({
                loginId: supplierAccess.loginId,
                businessUnit: supplierAccess.businessUnit,
                supplier: supplierAccess.supplier,
                isDefault: supplierAccess.isDefault
            });
        });

        return Promise.all(promises);
    }

    deleteSupplierAccess(deletedSupplierAccessList) {
        const promises = deletedSupplierAccessList.map(supplierAccess => {
            return this.dataService.deleteLoginIdSupplierAccess({
                acIdSupplierRelPk: supplierAccess.acIdSupplierRelPk
            });
        });

        return Promise.all(promises);
    }

    setDefaultLoginIdSupplierAccess(currentDefaultSupplierData) {
        return this.dataService.setDefaultLoginIdSupplierAccess(currentDefaultSupplierData);
    }

    static factory ( dataService ) {
        return new LoginIdService( dataService );
    }
}

LoginIdService.factory.$inject = [ 'dataService' ];
export default LoginIdService;
