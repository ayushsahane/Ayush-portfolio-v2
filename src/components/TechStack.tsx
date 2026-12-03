import { useMemo } from "react";

type Tech = {
  name: string;
  src: string; // file in /public/images/
};

const TechStack = () => {
  // Put ONLY the tech you actually use. (Correct file names from your public/images folder)
  const techs = useMemo<Tech[]>(
    () => [
      { name: "Python", src: "/images/python.png" },
      { name: "TensorFlow", src: "/images/tensorflow.png" },
      { name: "PyTorch", src: "/images/pytorch.png" },
      { name: "Pandas", src: "/images/pandas.png" },
      { name: "NumPy", src: "/images/numpy_lib.png" },

      { name: "JavaScript", src: "/images/JS.png" },
      { name: "C++", src: "/images/cpp_lang.png" },
      { name: "SQL", src: "/images/sql_db.png" },
      { name: "HTML", src: "/images/HTML.png" },
      { name: "CSS", src: "/images/CSS.png" },
      { name: "Express JS", src: "/images/express_js.png" },
      { name: "React", src: "/images/React.png" },
      { name: "Node JS", src: "/images/nodejs.png" },

      { name: "Git", src: "/images/git.png" },
      { name: "GitHub", src: "/images/github_logo.png" },
      { name: "VS Code", src: "/images/vscode.png" },
      { name: "Postman", src: "/images/postman_tool.png" },

      { name: "Jupyter", src: "/images/jupyter_nb.png" },
      { name: "Matplotlib", src: "/images/matplotlib_lib.png" },
      { name: "MongoDB", src: "/images/mongodb.png" },
      { name: "Scikit-learn", src: "/images/scikit_lib.png" },
      { name: "Keras", src: "/images/keras_lib.png" },
      { name: "Spark", src: "/images/spark_lib.png" },
      { name: "SciPy", src: "/images/scipy_lib.png" },
      { name: "Anaconda", src: "/images/anaconda_lib.png" },
      { name: "R", src: "/images/r_lang.png" },
      { name: "PHP", src: "/images/PHP_logo.png" },
      { name: "django", src: "/images/Django.png" },
      { name: "PyCharm", src: "/images/Pycharm.png" },
      { name: "Spyder", src: "/images/Spyder.png" },
    ],
    []
  );

  return (
    <section className="techstack-section" id="techstack">
      <div className="techstack-container">
        <h2 className="techstack-heading">
          My <span>Techstack</span>
        </h2>

        <div className="techstack-wall" aria-label="Tech stack">
          {techs.map((t) => (
            <div className="techstack-card" key={t.name} title={t.name}>
              <div className="techstack-logoWrap">
                <img
                  className="techstack-logo"
                  src={t.src}
                  alt={t.name}
                  loading="lazy"
                  draggable={false}
                />
              </div>
              <div className="techstack-name">{t.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;