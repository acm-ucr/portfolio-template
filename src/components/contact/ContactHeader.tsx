"use client";
import Link from "next/link";
import { Link as LinkIcon } from "lucide-react";
import { motion } from "motion/react";
import socials from "@/data/socials/socials";

const ContactHeader = () => {
  return (
    <div className="bg-contact-bg text-contact-text min-h-screen px-12 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
      >
        <h1 className="mb-6 text-7xl font-bold">Contact</h1>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.2 }}
      >
        <p className="mb-7 max-w-4xl text-2xl leading-relaxed font-semibold">
          I believe that good design can make a real difference in the world —
          It can help businesses attract new customers, build stronger
          relationships, and create a more positive brand image.
        </p>
      </motion.div>

      <div className="max-w-screen-8xl">
        {socials.map((social, index) => (
          <motion.div
            key={social.name}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: index * 0.15 }}
            whileHover={{ scale: 1.02, x: 8 }}
          >
            <Link
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 border-b border-neutral-500 py-7 text-xl transition-colors duration-200 hover:text-white"
            >
              <LinkIcon size={20} strokeWidth={1.5} />
              <div>{social.name}</div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ContactHeader;
