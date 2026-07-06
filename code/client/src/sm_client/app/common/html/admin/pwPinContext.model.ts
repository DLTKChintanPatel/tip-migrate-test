import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';

/**
 * PwPinContext — isolated scope object passed to <password-mgmt [scope]="...">
 * for forced-login and voluntary-reset scenarios.
 *
 * The existing app.component `context` (= this) and all its methods are NEVER
 * touched.  This class provides an identical interface to passwordMgmt.html but
 * with its own state, so the two usages are completely independent.
 */
export class PwPinContext {

    // ── Properties read directly by passwordMgmt.html ──────────────────────
    isPinEnabled: boolean = false;
    headerModalActiveTab: 'password' | 'pin' = 'password';
    loginId: string = '';
    password: string = '';
    newpassword: string = '';
    confirmpassword: string = '';
    oldPin: string = '';
    newPin: string = '';
    reEnterPin: string = '';
    chgPinNextLogin: boolean = false;
    showHdrOldPin: boolean = false;
    showHdrNewPin: boolean = false;
    showHdrReEnterPin: boolean = false;
    headerPinAuthenticated: boolean = false;
    headerPinAuthError: boolean = false;
    hdrOldPinFieldChanged: boolean = false;
    hdrPinMismatchError: boolean = false;
    headerNewPinError: string = '';
    hdrSuccessTabType: 'password' | 'pin' = 'password';
    error: string = '';
    enforcePinComplexity: boolean = false;
    pinHistoryCount: number = 0;
    minPinLength: number = 4;
    readonly maxPinLength: number = 40;

    // ── Internal ────────────────────────────────────────────────────────────
    /** true = Cancel triggers logout warning; false = Cancel just closes modal */
    isForceMode: boolean = false;
    /** Which tab the user is required to complete (only enforced when isForceMode) */
    private forceTab: 'password' | 'pin' | null = null;
    /** Ref set by app.component immediately after modalService.show() */
    modalRef: any = null;     // BsModalRef
    private onForceDone: (() => void) | null = null;
    private getLangFn: (() => any) | null = null;

    constructor(
        private angularDataService: any,   // AngularDataService
        private tipSharedService: any      // TipSharedService
    ) {}

    /**
     * Called by app.component before every modalService.show().
     * Resets ALL state so stale values never leak between openings.
     */
    reset(
        userData: any,
        tab: 'password' | 'pin',
        isForce: boolean,
        getLangFn: () => any,
        onForceDone?: () => void
    ): void {
        this.headerModalActiveTab = tab;
        this.isForceMode          = isForce;
        this.forceTab             = isForce ? tab : null;
        this.getLangFn            = getLangFn;
        this.onForceDone          = onForceDone || null;

        // User / setup data
        this.loginId = userData?.loginId || '';
        const setup  = userData?.setupObj;
        this.minPinLength         = setup?.pinMinLength   ?? 4;
        this.enforcePinComplexity = setup?.enforcePinComplexity === 'T';
        this.pinHistoryCount      = setup?.pinNumToRemember ?? 0;

        // For force-password: hide the PIN tab so the user cannot switch away.
        // For force-PIN / voluntary: show the PIN tab.
        this.isPinEnabled = tab === 'pin';

        // Clear all fields
        this.password            = '';
        this.newpassword         = '';
        this.confirmpassword     = '';
        this.oldPin              = '';
        this.newPin              = '';
        this.reEnterPin          = '';
        this.chgPinNextLogin     = false;
        this.showHdrOldPin       = false;
        this.showHdrNewPin       = false;
        this.showHdrReEnterPin   = false;
        this.headerPinAuthenticated = false;
        this.headerPinAuthError  = false;
        this.hdrOldPinFieldChanged = false;
        this.hdrPinMismatchError = false;
        this.headerNewPinError   = '';
        this.hdrSuccessTabType   = tab;
        this.error               = '';
    }

    // ── Methods called by passwordMgmt.html ─────────────────────────────────

    lang(): any {
        return this.getLangFn ? this.getLangFn() : {};
    }

    cancelPSW(): void {
        if (this.isForceMode) {
            const msg = this.lang().PIN_CANCEL_SOFT ||
                'Warning: If you do not complete the required change you will be logged out. Do you wish to Continue?';
            this.tipSharedService.messageDialogBoxService
                .show(msg, MESSAGE_DIALOG_BOX.YESNO)
                .then((response: string) => {
                    if (response === MESSAGE_DIALOG_BOX.YES) {
                        this.modalRef?.hide();
                        this.tipSharedService.appDomain.dispatchEvent('LOGOUT');
                    } else {
                        // Return focus to the first mandatory field
                        const focusId = this.forceTab === 'pin' ? 'hdrOldPin' : 'hdrPassWord';
                        setTimeout(() => {
                            document.getElementById(focusId)?.focus({ preventScroll: true });
                        }, 100);
                    }
                });
        } else {
            this.modalRef?.hide();
        }
    }

    changePSW(): void {
        // Guard: in force mode the user cannot submit from the wrong tab.
        if (this.isForceMode && this.forceTab && this.headerModalActiveTab !== this.forceTab) {
            const tabLabel = this.forceTab === 'pin'
                ? (this.lang().PIN      || 'PIN')
                : (this.lang().PASSWORD || 'Password');
            this.tipSharedService.messageDialogBoxService
                .show(`Please change your ${tabLabel} to continue.`, MESSAGE_DIALOG_BOX.OK);
            return;
        }
        if (this.headerModalActiveTab === 'pin') {
            this.changePinInternal();
        } else {
            this.changePasswordInternal();
        }
    }

    selectHdrPinTab(): void {
        this.headerModalActiveTab = 'pin';
        setTimeout(() => document.getElementById('hdrOldPin')?.focus(), 100);
    }

    authenticateHdrOldPin(): void {
        if (!this.hdrOldPinFieldChanged && !this.oldPin) return;
        if (this.hdrOldPinFieldChanged || this.oldPin) {
            this.hdrOldPinFieldChanged = false;
            const params = { loginIdToChangePin: this.loginId, password: this.oldPin };
            this.angularDataService.authenticatePin(params).subscribe((data: any) => {
                if (!data || !data.isSuccess) {
                    this.headerPinAuthenticated = false;
                    this.headerPinAuthError     = true;
                    setTimeout(() => document.getElementById('hdrOldPin')?.focus({ preventScroll: true }), 100);
                } else {
                    this.headerPinAuthError     = false;
                    this.headerPinAuthenticated = true;
                    setTimeout(() => document.getElementById('hdrNewPin')?.focus({ preventScroll: true }), 100);
                }
            });
        }
    }

    checkHdrPinMatch(): void {
        if (!this.reEnterPin || !this.newPin) return;
        if (this.reEnterPin !== this.newPin) {
            this.showMsg(this.lang().PIN_MISMATCH, 'hdrReEnterPin');
        }
    }

    getHdrPinLengthMsg(): string {
        return `${this.minPinLength}–${this.maxPinLength} characters`;
    }

    getHdrPinHistoryMsg(): string {
        return (this.lang().PIN_HISTORY_INVALID || '')
            .replace('{0}', String(this.pinHistoryCount));
    }

    // ── Private helpers ──────────────────────────────────────────────────────

    private isPinComplexityValid(pin: string): boolean {
        const codes       = pin.split('').map(c => c.charCodeAt(0));
        const allSame     = codes.every(c => c === codes[0]);
        const isAscending = codes.every((c, i) => i === 0 || c === codes[i - 1] + 1);
        const isDescending= codes.every((c, i) => i === 0 || c === codes[i - 1] - 1);
        const hasUpper    = /[A-Z]/.test(pin);
        const hasLower    = /[a-z]/.test(pin);
        const hasDigit    = /[0-9]/.test(pin);
        return !allSame && !isAscending && !isDescending && hasUpper && hasLower && hasDigit;
    }

    private empty(val: string): boolean {
        return !val || val.trim() === '';
    }

    private showMsg(msg: string, focusId?: string): void {
        this.tipSharedService.messageDialogBoxService
            .show(msg, MESSAGE_DIALOG_BOX.OK)
            .then(() => {
                if (focusId) {
                    setTimeout(() => {
                        document.getElementById(focusId)?.focus({ preventScroll: true });
                    }, 400);
                }
            });
    }

    private onSuccess(): void {
        if (this.isForceMode) {
            this.modalRef?.hide();
            this.clearFields();
            if (this.onForceDone) this.onForceDone();
        } else {
            this.modalRef?.hide();
            showModal('#successUpdate');
            this.clearFields();
        }
    }

    private onFailure(message: string): void {
        const L = this.lang();
        this.error = message ? (L[message] || message) : '';
        this.modalRef?.hide();
        showModal('#pwChangeFailed');
    }

    private changePinInternal(): void {
        const newPin    = this.newPin    || '';
        const reEnterPin= this.reEnterPin|| '';
        const L         = this.lang();

        // PREVENT-UM-0002: length
        if (!this.empty(newPin) && (newPin.length < this.minPinLength || newPin.length > this.maxPinLength)) {
            this.showMsg(L.PIN_LENGTH_INVALID, 'hdrReEnterPin'); return;
        }
        // PREVENT-UM-0005: complexity
        if (!this.empty(newPin) && this.enforcePinComplexity && !this.isPinComplexityValid(newPin)) {
            this.showMsg(L.PIN_COMPLEXITY_INVALID, 'hdrReEnterPin'); return;
        }
        // Mismatch
        if (!this.empty(newPin) && !this.empty(reEnterPin) && newPin !== reEnterPin) {
            this.showMsg(L.PIN_MISMATCH, 'hdrReEnterPin'); return;
        }

        if (!this.empty(this.oldPin) && !this.empty(newPin) && !this.empty(reEnterPin)) {
            // PREVENT-UM-0004: history check
            this.angularDataService.checkPinHistory({
                loginIdToChangePin: this.loginId, newPin
            }).subscribe((historyResult: any) => {
                if (historyResult && historyResult.message === 'PIN_ONE_OF_THE_OLD_PIN') {
                    const msg = (L.PIN_HISTORY_INVALID || '').replace('{0}', String(this.pinHistoryCount));
                    this.showMsg(msg, 'hdrReEnterPin');
                    return;
                }
                const params = {
                    loginIdToChangePin: this.loginId,
                    password:          this.oldPin,
                    newPin,
                    chgPinNextLogin:   this.chgPinNextLogin ? 'T' : 'F'
                };
                this.angularDataService.changePin(params).subscribe((result: any) => {
                    if (result && result.isSuccess) {
                        this.hdrSuccessTabType = 'pin';
                        this.onSuccess();
                    } else {
                        this.onFailure(result?.message);
                    }
                });
            });
        } else {
            // Empty field guidance
            if (this.empty(this.oldPin)) {
                this.showMsg(L.PLEASE_ENTER_OLD_PIN, 'hdrOldPin');
            } else if (this.empty(newPin)) {
                this.showMsg(L.PLEASE_ENTER_NEW_PIN_AND_REENTER_PIN, 'hdrNewPin');
            } else if (this.empty(reEnterPin)) {
                this.hdrPinMismatchError = true;
                setTimeout(() => document.getElementById('hdrReEnterPin')?.focus({ preventScroll: true }), 100);
            }
        }
    }

    private changePasswordInternal(): void {
        const params = {
            password:        this.password,
            newpassword:     this.newpassword,
            confirmpassword: this.confirmpassword
        };
        this.angularDataService.changePassword(params).subscribe((result: any) => {
            const message = result?.message;
            if (message === 'SUCCESS') {
                this.hdrSuccessTabType = 'password';
                this.onSuccess();
            } else {
                this.onFailure(message);
            }
        });
    }

    private clearFields(): void {
        this.password            = '';
        this.newpassword         = '';
        this.confirmpassword     = '';
        this.oldPin              = '';
        this.newPin              = '';
        this.reEnterPin          = '';
        this.error               = '';
        this.headerNewPinError   = '';
        this.headerPinAuthenticated = false;
        this.headerPinAuthError  = false;
        this.hdrPinMismatchError = false;
    }
}
