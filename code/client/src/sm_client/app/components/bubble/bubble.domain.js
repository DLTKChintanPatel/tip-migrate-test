// LINT_TAG 1206173D8B885C68F781DC142957A0325DF1E533EFCC1405E0EBE053230A6B7


const DASH = new WeakMap();

class BubbleDomain {
    constructor() {
        DASH.set(this, {});
    }

    setStoreData(data) {
        DASH.set(this, data);
    }

    static factory () {
        return new BubbleDomain();
    }
}

export default BubbleDomain;
