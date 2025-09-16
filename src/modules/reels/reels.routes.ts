import type { FastifyInstance, FastifyPluginAsync } from "fastify";
import { reelsService } from "./reels.service";

const reelsRoutes: FastifyPluginAsync = async (fastify: FastifyInstance) => {
  const service = reelsService(fastify);

  fastify.get("/reels/grid", async (_,reply) => {
    const reels = await service.getAll();
    // Return a 200 status code with all reels
    return reply.code(200).send(reels);
  });
};

export { reelsRoutes };