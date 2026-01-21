
# Document Generation Engine (Reference Implementation)

This is a **complete, end-to-end reference backend** showing how:
- Documents are designed (structure, data contract, template)
- Definitions are published as immutable snapshots
- PDFs are generated programmatically
- Batch automation sends documents to customers

This project is **educational by design**:
- It may not run out-of-the-box
- All flows are complete and integrated
- Focus is on architecture and correctness

## Key Concepts
- Definitions ≠ Instances
- Snapshots drive runtime
- Rendering and delivery are separated

## Flow
1. Create document metadata
2. Define structure
3. Define data contract
4. Upload template
5. Publish snapshot
6. Batch-generate PDFs
7. Send emails

See `src/jobs/monthlyBatchJob.ts` for automation example.
