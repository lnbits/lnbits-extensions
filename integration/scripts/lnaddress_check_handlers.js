var settings = JSON.parse(prev.getResponseDataAsString())
var handlers = settings.ln_address_extensions || {}
var expected = String(Parameters)

if (!handlers.lnurlp || !handlers.lnaddress) {
    AssertionResult.setFailureMessage("Both lnurlp and lnaddress must be active handlers")
    AssertionResult.setFailure(true)
} else if (settings.lnbits_ln_address_extension !== expected) {
    AssertionResult.setFailureMessage(
        "Expected " + expected + " to remain selected, got " + settings.lnbits_ln_address_extension
    )
    AssertionResult.setFailure(true)
}
