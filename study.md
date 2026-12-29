# AI Engineer study log

Topics from a daily lesson with an AI tutor, July and August 2026.

## Foundations

- Batch, online and async inference
- Human review for uncertain cases (used in: Video library search and logo misuse detection)
- Message queues and the claim check pattern

## Model serving

- Dynamic batching with Triton
- KV cache and PagedAttention
- Speculative decoding
- Video decoding on the GPU
- Cold starts and scale to zero
- Quantization
- Inference graphs
- Continuous batching
- Prefix caching

## Drift and metrics

- Data drift and concept drift
- Slice-based evaluation (used in: One defect model for many products; Local multilingual document Q&A)
- Model decay after launch

## Evaluating LLMs and agents

- Trajectory evaluation
- Simulated users and test sets
- Distributed tracing
- LLM as a judge
- Tracing agent workflows

## Data and labeling

- Feature stores
- Columnar databases
- Lambda and Kappa architectures
- Active learning
- Closed-loop data engines

## Rollout and experiments

- Shadow and canary releases
- A/B tests and multi-armed bandits

## Cost and GPU sharing

- Semantic caching
- Idle GPUs and spot instances
- Routing between small and large models
- Time-slicing, MPS and MIG
- Serving many LoRA adapters

## Agents

- 12-factor agents
- Long-term and tiered memory
- Multi-agent systems
- Model Context Protocol (used in: Local multilingual document Q&A)
- Checkpoints and fault tolerance
- AI gateways and fallback routing

## Retrieval

- Multimodal RAG
- Approximate nearest neighbors with HNSW (used in: Video library search and logo misuse detection)
- Product quantization
- GraphRAG
- Text-to-video search (used in: Video library search and logo misuse detection)

## Infrastructure and edge

- Continuous training pipelines
- CPU fallback for GPU cold starts
- API gateways
- Edge inference (used in: Real-time video and edge; Carton label reading)
- Load balancing gRPC for GPUs
- Batch inference with Ray
- Multi-model pipelines (used in: Video library search and logo misuse detection)
- Data, tensor and pipeline parallelism
- Ring Attention for long context
- Updating edge fleets with GitOps
