package com.tiptech.api.featureflag;

import com.tiptech.tipqaservices.service.featureflag.FeatureFlagService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

/**
 * Read-only endpoint that returns the cached feature-flag snapshot to the frontend
 * (and ops). Exposes NO secrets (no client id/secret, token URL, or token) — only the
 * evaluated flag values.
 */
@RestController(value = "FeatureFlagStatusController")
public class FeatureFlagStatusController {

    private final FeatureFlagService featureFlagService;

    @Autowired
    public FeatureFlagStatusController(FeatureFlagService featureFlagService) {
        this.featureFlagService = featureFlagService;
    }

    /**
     * Returns the full cached flag snapshot as a {@code flagKey -> value} map — backs the
     * frontend's one-shot load at app bootstrap.
     */
    @RequestMapping(value = {"/featureflag/all"}, method = RequestMethod.GET)
    public @ResponseBody Map<String, Object> all() {
        return featureFlagService.getAllFlags();
    }
}
