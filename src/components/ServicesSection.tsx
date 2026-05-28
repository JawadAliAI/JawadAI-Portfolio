import FadeIn from './FadeIn';

const SERVICES = [
  {
    number: '01',
    title: 'Autonomous AI Agents',
    description:
      'Architecting multi-agent cognitive systems (using LangGraph, CrewAI, AutoGen) with dynamic routing, tool usage, conversation memory, and RLHF integration to automate complex decision workflows with 90%+ efficiency gains.',
  },
  {
    number: '02',
    title: 'Generative AI & Advanced RAG',
    description:
      'Engineering high-precision Retrieval-Augmented Generation pipelines processing 1M+ documents daily with sub-100ms latency. Utilizing Pinecone, Chroma, and hybrid semantic search to eliminate hallucinations and secure knowledge.',
  },
  {
    number: '03',
    title: 'Computer Vision & Edge AI',
    description:
      'Developing real-time facial recognition systems, multi-modal medical diagnostics pipelines, and autonomous vehicle simulation models using PyTorch, OpenCV, and TensorFlow. Fully optimized for edge devices.',
  },
  {
    number: '04',
    title: 'LLM Fine-Tuning & Quantization',
    description:
      'Fine-tuning open-source models (LLaMA, BioBERT, Mistral) with advanced LoRA configurations. Reducing training and inference GPU costs by up to 80% while preserving exceptional model accuracy for domain-specific tasks.',
  },
  {
    number: '05',
    title: 'Scalable AI Infrastructure',
    description:
      'Orchestrating production AI deployments serving 10K+ concurrent users with 97.8% uptime. Scaling high-throughput AI backends using FastAPI, Docker, Kubernetes, and MLflow across robust AWS and Azure clusters.',
  },
];

const ServicesSection = () => {
  return (
    <section
      id="services"
      className="relative w-full bg-white rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 z-20"
    >
      <FadeIn y={40}>
        <h2
          className="text-center font-black uppercase text-[#0C0C0C] mb-16 sm:mb-20 md:mb-28 leading-none"
          style={{ fontSize: 'clamp(2.5rem, 11vw, 150px)' }}
        >
          Services
        </h2>
      </FadeIn>

      <div className="mx-auto max-w-5xl">
        {SERVICES.map((service, i) => (
          // Modified: slides in from x: -40 instead of y: 30
          <FadeIn key={service.number} delay={i * 0.08} x={-40} y={0}>
            <div
              className="flex flex-row items-start gap-6 sm:gap-10 md:gap-14 py-8 sm:py-10 md:py-12 border-t border-[#0C0C0C]/15 last:border-b"
            >
              <div
                className="shrink-0 font-black text-[#0C0C0C] leading-none"
                style={{ fontSize: 'clamp(2rem, 9vw, 120px)' }}
              >
                {service.number}
              </div>

              <div className="group flex flex-col gap-3 sm:gap-4 md:gap-5 pt-2 sm:pt-3 md:pt-4">
                <h3
                  className="font-medium uppercase text-[#0C0C0C] leading-tight relative inline-block w-fit clickable"
                  style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                >
                  {service.title}
                  <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-[#00f2fe] transition-all duration-500 group-hover:w-full" />
                </h3>
                <p
                  className="font-light leading-relaxed text-[#0C0C0C]/75 max-w-2xl text-justify"
                  style={{
                    fontSize: 'clamp(0.85rem, 1.6vw, 1.2rem)',
                  }}
                >
                  {service.description}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
