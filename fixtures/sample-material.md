Inside a tiny transformer — notes on "The cat sat on"

A tiny two-layer transformer reads the prompt "The cat sat on". Each token
("The", "cat", "sat", "on") becomes a vector: its embedding. Those vectors
form the residual stream — a running sum that every layer reads from and
writes back to.

Attention heads move information between positions. In layer 1, a
"previous-token head" makes each position attend mostly to the token right
before it: at "sat", most of the attention weight lands on "cat".

Some heads do more. An induction head looks for a repeated pattern: on text
like "The cat sat ... The cat", at the second "cat" it predicts what followed
the first "cat" — "sat". It does this in two steps: an earlier head notes
"the token after the first cat was sat", and the induction head copies that
forward.

The logit lens is a way to peek inside: apply the model's unembedding to the
residual stream after an intermediate layer, and you can read what the model
would predict if it stopped there. Early layers usually guess by syntax; the
real answer sharpens after the last attention layer.
